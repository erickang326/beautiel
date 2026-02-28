/**
 * Function Call handler
 * Processes function calls from Gemini and returns results
 */

import { Product } from '@/types/product';
import {
  ConsultationState,
  CollectedInfo,
  AgentResponse,
  ConsultationPhase,
} from '@/types/consultation';
import { ProductRecommendation, RoutineSummary, RoutineStep } from '@/ai/types/consultation.types';
import { recommend } from '../services/recommendation-engine';
import { FunctionCallData } from './gemini.client';

// Valid routine steps
const VALID_ROUTINE_STEPS: RoutineStep[] = ['cleanse', 'tone', 'treat', 'moisturize', 'protect'];

/**
 * Accumulated data from function calls during a chat session
 */
export interface FunctionCallAccumulator {
  collectedInfoUpdates: Partial<CollectedInfo>;
  productRecommendations: ProductRecommendation[];
  routineSummary?: RoutineSummary;
  searchedProducts: Product[];
  searchQueries: string[];
}

/**
 * Create a fresh accumulator
 */
export function createAccumulator(): FunctionCallAccumulator {
  return {
    collectedInfoUpdates: {},
    productRecommendations: [],
    routineSummary: undefined,
    searchedProducts: [],
    searchQueries: [],
  };
}

/**
 * Create function call handler with shared accumulator
 */
export function createFunctionCallHandler(
  state: ConsultationState,
  accumulator: FunctionCallAccumulator,
  products: Product[],
) {
  return async (name: string, args: Record<string, unknown>): Promise<Record<string, unknown>> => {
    switch (name) {
      case 'update_consultation':
        return handleUpdateConsultation(args, state, accumulator);

      case 'search_products':
        return handleSearchProducts(args, state, accumulator, products);

      case 'recommend_products':
        return handleRecommendProducts(args, state, accumulator);

      default:
        console.warn(`Unknown function call: ${name}`);
        return { error: `Unknown function: ${name}` };
    }
  };
}

/**
 * Handle update_consultation function call
 */
function handleUpdateConsultation(
  args: Record<string, unknown>,
  state: ConsultationState,
  accumulator: FunctionCallAccumulator,
): Record<string, unknown> {
  const updates = accumulator.collectedInfoUpdates;

  if (args.skinType && typeof args.skinType === 'string') {
    updates.skinType = args.skinType as CollectedInfo['skinType'];
  }
  if (Array.isArray(args.concerns)) {
    updates.concerns = [
      ...(updates.concerns || []),
      ...(args.concerns as string[]).filter(Boolean),
    ];
  }
  if (Array.isArray(args.allergies)) {
    updates.allergies = [
      ...(updates.allergies || []),
      ...(args.allergies as string[]).filter(Boolean),
    ];
  }
  if (args.preferenceType && typeof args.preferenceType === 'string') {
    updates.preferenceType = args.preferenceType as 'single' | 'routine';
  }
  if (Array.isArray(args.currentProducts)) {
    updates.currentProducts = [
      ...(updates.currentProducts || []),
      ...(args.currentProducts as string[]).filter(Boolean),
    ];
  }
  if (typeof args.budgetMin === 'number' || typeof args.budgetMax === 'number') {
    updates.budget = {
      ...(updates.budget || {}),
      ...(typeof args.budgetMin === 'number' ? { min: args.budgetMin } : {}),
      ...(typeof args.budgetMax === 'number' ? { max: args.budgetMax } : {}),
    };
  }
  if (args.baumannType && typeof args.baumannType === 'string') {
    updates.baumannType = args.baumannType;
  }

  console.log('update_consultation:', updates);
  return { success: true, updated: Object.keys(args) };
}

/**
 * Handle search_products function call - Profile-Based Recommendation Engine
 */
async function handleSearchProducts(
  args: Record<string, unknown>,
  state: ConsultationState,
  accumulator: FunctionCallAccumulator,
  products: Product[],
): Promise<Record<string, unknown>> {
  const queries = Array.isArray(args.queries)
    ? (args.queries as string[]).filter(q => typeof q === 'string' && q.trim())
    : [];

  accumulator.searchQueries = queries;

  // Merge current state with accumulated updates
  const mergedProfile: CollectedInfo = {
    skinType: accumulator.collectedInfoUpdates.skinType || state.collectedInfo.skinType,
    baumannType: accumulator.collectedInfoUpdates.baumannType || state.collectedInfo.baumannType,
    concerns: [...new Set([
      ...state.collectedInfo.concerns,
      ...(accumulator.collectedInfoUpdates.concerns || []),
    ])],
    allergies: [...new Set([
      ...state.collectedInfo.allergies,
      ...(accumulator.collectedInfoUpdates.allergies || []),
    ])],
    currentProducts: state.collectedInfo.currentProducts,
    pastExperience: state.collectedInfo.pastExperience,
    preferenceType: accumulator.collectedInfoUpdates.preferenceType || state.collectedInfo.preferenceType,
    budget: accumulator.collectedInfoUpdates.budget || state.collectedInfo.budget,
  };

  console.log('search_products (engine):', {
    queries,
    skinType: mergedProfile.skinType,
    concerns: mergedProfile.concerns,
    budget: mergedProfile.budget,
    catalogSize: products.length,
  });

  const result = await recommend(mergedProfile, queries, products);
  accumulator.searchedProducts = result.products;

  console.log(`Recommendation Engine: ${result.products.length} products selected (context: ${result.context.length} chars)`);

  if (result.products.length === 0) {
    return { count: 0, message: 'No matching products for this skin profile. Recommend based on general expertise.' };
  }

  return {
    count: result.products.length,
    catalog: result.context,
    instruction: 'Now call recommend_products with 3-5 picks from above (minimum 3). Use EXACT product names. Respect rank order — rank1 first.',
  };
}

/**
 * Handle recommend_products function call - extract UI data
 */
function handleRecommendProducts(
  args: Record<string, unknown>,
  state: ConsultationState,
  accumulator: FunctionCallAccumulator,
): Record<string, unknown> {
  const rawRecs = Array.isArray(args.recommendations) ? args.recommendations : [];

  const validRecs: ProductRecommendation[] = rawRecs
    .filter((rec: unknown): rec is Record<string, unknown> => {
      if (!rec || typeof rec !== 'object') return false;
      const r = rec as Record<string, unknown>;
      return typeof r.productName === 'string' && r.productName.length > 0;
    })
    .map((rec: Record<string, unknown>) => {
      let routineStep = rec.routineStep as string;
      if (!VALID_ROUTINE_STEPS.includes(routineStep as RoutineStep)) {
        routineStep = guessRoutineStep(rec.productName as string) || 'treat';
      }

      let keyIngredients = Array.isArray(rec.keyIngredients)
        ? (rec.keyIngredients as string[]).slice(0, 3)
        : [];

      return {
        productName: (rec.productName as string).trim(),
        routineStep: routineStep as RoutineStep,
        keyIngredients,
        feature: (rec.feature as string) || '',
        reason: (rec.reason as string) || '',
        isPrimary: rec.isPrimary === true,
      };
    });

  accumulator.productRecommendations = validRecs;

  // Extract routine summary
  if (args.routineTitle && typeof args.routineTitle === 'string') {
    const mergedSkinType = accumulator.collectedInfoUpdates.skinType || state.collectedInfo.skinType;
    const mergedConcerns = [
      ...state.collectedInfo.concerns,
      ...(accumulator.collectedInfoUpdates.concerns || []),
    ];

    accumulator.routineSummary = {
      title: args.routineTitle as string,
      description: (args.routineDescription as string) || '',
      targetSkinType: mergedSkinType,
      targetConcerns: mergedConcerns,
    };
  }

  console.log('recommend_products:', validRecs.length, 'recommendations');
  return { success: true, count: validRecs.length };
}

/**
 * Guess routine step from product name
 */
function guessRoutineStep(productName: string): RoutineStep | null {
  const name = productName.toLowerCase();
  if (name.includes('cleanser') || name.includes('cleansing') || name.includes('foam') || name.includes('wash')) return 'cleanse';
  if (name.includes('toner') || name.includes('toning') || name.includes('lotion')) return 'tone';
  if (name.includes('serum') || name.includes('ampoule') || name.includes('essence') || name.includes('treatment')) return 'treat';
  if (name.includes('cream') || name.includes('moisturizer') || name.includes('emulsion') || name.includes('gel')) return 'moisturize';
  if (name.includes('sun') || name.includes('spf') || name.includes('uv') || name.includes('protect')) return 'protect';
  return null;
}

/**
 * Build AgentResponse from function call data + model text
 */
export function buildAgentResponse(
  text: string,
  functionCalls: FunctionCallData[] | undefined,
  accumulator: FunctionCallAccumulator,
  currentState: ConsultationState,
): AgentResponse {
  const hasRecommendations = accumulator.productRecommendations.length > 0;
  const hasSearch = accumulator.searchedProducts.length > 0;
  const hasUpdates = Object.keys(accumulator.collectedInfoUpdates).length > 0;

  // Compute checklist from merged state
  const merged = mergeInfo(currentState.collectedInfo, accumulator.collectedInfoUpdates);
  const checklist = computeChecklist(currentState, merged);

  // Determine phase
  let currentPhase: ConsultationPhase;
  let nextAction: AgentResponse['nextAction'];

  if (hasRecommendations) {
    currentPhase = 'recommending';
    nextAction = 'make_recommendation';
  } else if (hasSearch) {
    currentPhase = 'recommending';
    nextAction = 'make_recommendation';
  } else if (checklist.readyToRecommend) {
    currentPhase = 'ready_to_recommend';
    nextAction = 'continue_conversation';
  } else if (merged.skinType) {
    currentPhase = 'gathering_concerns';
    nextAction = hasUpdates ? 'ask_concerns' : 'continue_conversation';
  } else {
    currentPhase = currentState.phase === 'greeting' ? 'greeting' : 'gathering_skin_type';
    nextAction = hasUpdates ? 'ask_skin_type' : 'continue_conversation';
  }

  // If no function calls were made, determine from text context
  if (!functionCalls || functionCalls.length === 0) {
    nextAction = 'continue_conversation';
  }

  return {
    thought: functionCalls?.map(fc => fc.name).join(', ') || 'text response',
    collectedInfo: accumulator.collectedInfoUpdates,
    nextAction,
    currentPhase,
    messageToUser: text || "I'm here to help! Could you tell me about your skin type and concerns?",
    searchQueries: accumulator.searchQueries.length > 0 ? accumulator.searchQueries : undefined,
    productRecommendations: hasRecommendations ? accumulator.productRecommendations : undefined,
    routineSummary: accumulator.routineSummary,
    recommendedProducts: hasRecommendations
      ? accumulator.productRecommendations.map(r => r.productName)
      : undefined,
    checklist,
  };
}

/**
 * Merge current info with updates
 */
function mergeInfo(current: CollectedInfo, updates: Partial<CollectedInfo>): CollectedInfo {
  return {
    skinType: updates.skinType ?? current.skinType,
    baumannType: updates.baumannType ?? current.baumannType,
    concerns: [...new Set([...current.concerns, ...(updates.concerns || [])])],
    allergies: [...new Set([...current.allergies, ...(updates.allergies || [])])],
    currentProducts: [...new Set([...current.currentProducts, ...(updates.currentProducts || [])])],
    pastExperience: current.pastExperience,
    preferenceType: updates.preferenceType ?? current.preferenceType,
    budget: updates.budget ?? current.budget,
  };
}

/**
 * Compute checklist from merged state
 */
function computeChecklist(
  currentState: ConsultationState,
  merged: CollectedInfo,
): AgentResponse['checklist'] {
  return {
    hasSkinType: !!merged.skinType,
    hasConcerns: merged.concerns.length > 0,
    hasAllergies: currentState.checklist.hasAllergies || merged.allergies.length > 0,
    hasCurrentProducts: merged.currentProducts.length > 0,
    hasPreferenceType: !!merged.preferenceType,
    readyToRecommend: !!merged.skinType && merged.concerns.length > 0,
  };
}
