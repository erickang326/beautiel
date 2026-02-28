/**
 * AI Chat Service
 * Function Calling based flow (no JSON-in-prompt)
 */

import { Product } from '@/types/product';
import { LocaleCode } from '@/types/locale';
import { AttachedImage } from '@/types';
import {
  ConsultationState,
  AgentResponse,
  initialConsultationState,
  CollectedInfo
} from '@/types/consultation';
import { getSystemPrompt } from '../prompts';
import { getWelcomeResponse, getPersonalizedWelcomeResponse } from '../prompts';
import { GeminiClient, ChatHistoryItem } from './gemini.client';
import { createErrorResponse } from './response.parser';
import { getModelConfig } from '../config/model.config';
// RAG knowledge context removed - recommendation engine handles product search
import { getToolDeclarations } from '../tools';
import {
  createAccumulator,
  createFunctionCallHandler,
  buildAgentResponse,
} from './function-handler';

/**
 * Welcome response (no AI call needed)
 */
export function getWelcomeAgentResponse(
  locale: LocaleCode,
  consultationState?: ConsultationState
): AgentResponse {
  if (consultationState?.collectedInfo.skinType && consultationState.collectedInfo.concerns.length > 0) {
    const { skinType, concerns } = consultationState.collectedInfo;
    return getPersonalizedWelcomeResponse(locale, skinType, concerns);
  }
  return getWelcomeResponse(locale);
}

/**
 * Safe merge collectedInfo (protect existing values from null overwrite)
 */
function safeMergeCollectedInfo(
  current: CollectedInfo,
  update: Partial<CollectedInfo>
): CollectedInfo {
  return {
    skinType: update.skinType !== undefined && update.skinType !== null
      ? update.skinType
      : current.skinType,
    preferenceType: update.preferenceType !== undefined && update.preferenceType !== null
      ? update.preferenceType
      : current.preferenceType,
    budget: update.budget !== undefined && update.budget !== null
      ? update.budget
      : current.budget,
    concerns: [
      ...new Set([
        ...current.concerns,
        ...(update.concerns || [])
      ].filter(Boolean))
    ],
    allergies: [
      ...new Set([
        ...current.allergies,
        ...(update.allergies || [])
      ].filter(Boolean))
    ],
    currentProducts: [
      ...new Set([
        ...current.currentProducts,
        ...(update.currentProducts || [])
      ].filter(Boolean))
    ],
    pastExperience: {
      liked: [
        ...new Set([
          ...current.pastExperience.liked,
          ...(update.pastExperience?.liked || [])
        ].filter(Boolean))
      ],
      disliked: [
        ...new Set([
          ...current.pastExperience.disliked,
          ...(update.pastExperience?.disliked || [])
        ].filter(Boolean))
      ]
    }
  };
}

/**
 * Update consultation state from AgentResponse
 */
export function updateConsultationState(
  currentState: ConsultationState,
  agentResponse: AgentResponse
): ConsultationState {
  const newCollectedInfo = safeMergeCollectedInfo(
    currentState.collectedInfo,
    agentResponse.collectedInfo
  );

  const newChecklist = {
    hasSkinType: currentState.checklist.hasSkinType || agentResponse.checklist.hasSkinType,
    hasConcerns: currentState.checklist.hasConcerns || agentResponse.checklist.hasConcerns,
    hasAllergies: currentState.checklist.hasAllergies || agentResponse.checklist.hasAllergies,
    hasCurrentProducts: currentState.checklist.hasCurrentProducts || agentResponse.checklist.hasCurrentProducts,
    hasPreferenceType: currentState.checklist.hasPreferenceType || agentResponse.checklist.hasPreferenceType,
    readyToRecommend: agentResponse.checklist.readyToRecommend,
  };

  return {
    phase: agentResponse.currentPhase,
    collectedInfo: newCollectedInfo,
    checklist: newChecklist,
    history: [
      ...currentState.history,
      {
        phase: agentResponse.currentPhase,
        action: agentResponse.nextAction,
        timestamp: Date.now()
      }
    ]
  };
}

/**
 * Truncate chat history
 */
function truncateHistory(history: ChatHistoryItem[], maxLength: number): ChatHistoryItem[] {
  if (history.length <= maxLength) return history;

  const preserveCount = Math.min(2, history.length);
  const preserved = history.slice(0, preserveCount);
  const recent = history.slice(-(maxLength - preserveCount));
  return [...preserved, ...recent];
}

/**
 * Send message to Gemini with Function Calling
 *
 * Flow:
 * 1. Send user message with tools → AI may call update_consultation / search_products
 * 2. Function handler processes calls (RAG search, state updates)
 * 3. AI receives results → may call recommend_products
 * 4. Build AgentResponse from accumulated function call data
 */
export async function sendMessageToGeminiAgent(
  history: ChatHistoryItem[],
  userMessage: string,
  products: Product[],
  locale: LocaleCode = 'en',
  consultationState?: ConsultationState,
  images?: AttachedImage[],
  enableJudge: boolean = true
): Promise<{
  response: AgentResponse;
  rawText: string;
  searchedProducts?: Product[];
}> {
  const state = consultationState || initialConsultationState;
  const modelConfig = getModelConfig();
  const truncatedHistory = truncateHistory(history, modelConfig.maxChatHistory);

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("Gemini API Key is missing");
      return {
        response: createErrorResponse(locale, 'api_key'),
        rawText: '',
      };
    }

    // Build system prompt (minimal persona + user info)
    const systemPrompt = getSystemPrompt(locale, state);

    // Create accumulator for function call data
    const accumulator = createAccumulator();
    const handleFunctionCall = createFunctionCallHandler(state, accumulator, products);

    // Send message with Function Calling
    const client = new GeminiClient();
    const tools = getToolDeclarations();

    const chatResult = await client.chatWithTools(
      systemPrompt,
      truncatedHistory,
      userMessage,
      tools,
      handleFunctionCall,
      images,
    );

    console.log('Chat result:', {
      textLength: chatResult.text.length,
      functionCalls: chatResult.functionCalls?.map(fc => fc.name) || [],
      searchedProducts: accumulator.searchedProducts.length,
      recommendations: accumulator.productRecommendations.length,
    });

    // Build AgentResponse from accumulated data
    const agentResponse = buildAgentResponse(
      chatResult.text,
      chatResult.functionCalls,
      accumulator,
      state,
    );

    return {
      response: agentResponse,
      rawText: chatResult.text,
      searchedProducts: accumulator.searchedProducts.length > 0
        ? accumulator.searchedProducts
        : undefined,
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      response: createErrorResponse(locale, 'general'),
      rawText: '',
    };
  }
}

/**
 * Legacy function for backward compatibility
 */
export async function sendMessageToGemini(
  history: ChatHistoryItem[],
  userMessage: string,
  products: Product[],
  locale: LocaleCode = 'en'
): Promise<string> {
  const { response } = await sendMessageToGeminiAgent(
    history,
    userMessage,
    products,
    locale
  );
  return response.messageToUser;
}
