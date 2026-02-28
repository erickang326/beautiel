/**
 * Recommendation Engine
 *
 * Two paths:
 * 1. Baumann path (primary): Firestore-stored pre-computed recs (set once by admin)
 * 2. Legacy path (fallback): Dynamic scoring for users without Baumann type
 */

import { Product } from '@/types/product';
import { CollectedInfo } from '@/types/consultation';
import { isBaumannSkinType } from '@/types/baumann';
import { RoutineStep } from '@/ai/types/consultation.types';
import { loadBaumannCache, getStoredSlot } from './baumann-recommendation-cache';
import type { RoutineStepId } from '@/config/baumann-routines';
import {
  CONCERN_INGREDIENT_MAP,
  SKIN_TYPE_INGREDIENT_GUIDE,
} from '../config/ingredient-concern.map';
import { getRoutineStep, isSkincareCategory, ROUTINE_STEPS_ORDERED } from '../config/category-routine.map';
import { getEffectiveSuitableFor, getEffectiveKeyIngredients } from './ingredient-analyzer';

export interface RecommendationResult {
  products: Product[];
  context: string;
}

// Legacy scoring types
interface ScoredProduct {
  product: Product;
  score: number;
  routineStep: RoutineStep;
  matchedIngredients: string[];
}

const LEGACY_WEIGHTS = {
  skinType: 0.30,
  concern: 0.35,
  similarity: 0.20,
  query: 0.10,
  popularity: 0.05,
};

const ROUTINE_PER_STEP = 2;
const SINGLE_TOP_N = 5;
const MIN_PRODUCTS = 3;

const STEP_ORDER: RoutineStepId[] = ['cleanse', 'tone', 'treat', 'moisturize', 'protect'];

/**
 * Main entry point (async — Baumann path needs Firestore)
 */
export async function recommend(
  profile: CollectedInfo,
  queries: string[],
  products: Product[],
): Promise<RecommendationResult> {
  if (!products || products.length === 0) {
    return { products: [], context: 'No products available in catalog.' };
  }

  // Baumann path: load from Firestore (set once by admin)
  if (profile.baumannType && isBaumannSkinType(profile.baumannType)) {
    return recommendBaumann(profile, products);
  }

  // Legacy path: dynamic scoring
  return recommendLegacy(profile, queries, products);
}

// ============================================
// Baumann Path (Firestore-stored, admin-set)
// ============================================

async function recommendBaumann(
  profile: CollectedInfo,
  products: Product[],
): Promise<RecommendationResult> {
  const baumannType = profile.baumannType!;

  const data = await loadBaumannCache();
  if (!data) {
    console.warn('[Baumann] No pre-computed data in Firestore. Falling back to legacy scoring.');
    return recommendLegacy(profile, [], products);
  }

  // Post-filter helpers
  const allergyLower = (profile.allergies || []).map(a => a.toLowerCase().trim());
  const isRoutine = profile.preferenceType !== 'single';

  // Build product lookup by ID
  const productMap = new Map(products.map(p => [p.id, p]));

  interface RankedItem {
    product: Product;
    step: RoutineStepId;
    rank: number;
    score: number;
  }

  const allRanked: RankedItem[] = [];

  for (const step of STEP_ORDER) {
    const slot = getStoredSlot(data, baumannType, step);
    let stepRank = 0;

    for (const entry of slot) {
      const product = productMap.get(entry.productId);
      if (!product) continue;

      // Stock filter
      if (product.stockQuantity === 0) continue;

      // Allergen filter
      if (allergyLower.length > 0) {
        const ings = [...(product.ingredients || []), ...(product.keyIngredients || [])]
          .map(i => i.toLowerCase());
        if (allergyLower.some(a => ings.some(i => i.includes(a) || a.includes(i)))) continue;
      }

      // Budget filter
      if (profile.budget) {
        if (profile.budget.min !== undefined && product.price < profile.budget.min) continue;
        if (profile.budget.max !== undefined && product.price > profile.budget.max) continue;
      }

      stepRank++;
      allRanked.push({ product, step, rank: stepRank, score: entry.score });
    }
  }

  if (allRanked.length === 0) {
    return { products: [], context: 'No products available after filtering.' };
  }

  // Select products
  let selected: RankedItem[];
  if (isRoutine) {
    selected = [];
    for (const step of STEP_ORDER) {
      const stepItems = allRanked.filter(r => r.step === step);
      selected.push(...stepItems.slice(0, ROUTINE_PER_STEP));
    }
  } else {
    selected = [...allRanked].sort((a, b) => b.score - a.score).slice(0, SINGLE_TOP_N);
  }

  // Ensure minimum
  if (selected.length < MIN_PRODUCTS) {
    const selectedIds = new Set(selected.map(s => s.product.id));
    const remaining = allRanked.filter(r => !selectedIds.has(r.product.id))
      .sort((a, b) => b.score - a.score);
    selected.push(...remaining.slice(0, MIN_PRODUCTS - selected.length));
  }

  // Build context
  const concerns = profile.concerns.join(', ') || 'general';
  const lines: string[] = [];

  if (isRoutine) {
    lines.push(`ROUTINE for Baumann ${baumannType} + ${concerns}:`);
    let globalRank = 0;
    for (const step of STEP_ORDER) {
      for (const item of selected.filter(s => s.step === step)) {
        globalRank++;
        const p = item.product;
        const key = (p.keyIngredients || []).slice(0, 2).join(',') || 'N/A';
        lines.push(`rank${globalRank} ${step.toUpperCase()}: ${p.brand || ''} ${p.name}|$${p.price}|(${key}) ★${item.score}`);
      }
    }
  } else {
    lines.push(`TOP picks for Baumann ${baumannType} + ${concerns}:`);
    selected.forEach((item, i) => {
      const p = item.product;
      const key = (p.keyIngredients || []).slice(0, 2).join(',') || 'N/A';
      lines.push(`rank${i + 1}: ${p.brand || ''} ${p.name}|$${p.price}|${p.category}|(${key}) ★${item.score}`);
    });
  }

  lines.push('NOTE: rank1 = best match. For alternatives, recommend from lower ranks.');

  console.log(`[Recommend] Baumann ${baumannType}: ${selected.length} products from Firestore recs (${data.generatedAt})`);

  return { products: selected.map(s => s.product), context: lines.join('\n') };
}

// ============================================
// Legacy Path (dynamic scoring fallback)
// ============================================

async function recommendLegacy(
  profile: CollectedInfo,
  queries: string[],
  products: Product[],
): Promise<RecommendationResult> {
  const inStockCatalog = products.filter(p => p.stockQuantity !== 0);
  const safeCatalog = filterAllergens(inStockCatalog, profile.allergies);
  const pricedCatalog = filterByPrice(safeCatalog, profile.budget);
  const skincareCatalog = pricedCatalog.filter(p => isSkincareCategory(p.category));

  if (skincareCatalog.length === 0) {
    return { products: [], context: 'No skincare products available after filtering.' };
  }

  const scored = skincareCatalog.map(product => scoreProduct(product, profile, queries));
  const isRoutine = profile.preferenceType !== 'single';
  const selected = isRoutine
    ? selectByRoutineStep(scored, ROUTINE_PER_STEP)
    : selectTopProducts(scored, SINGLE_TOP_N);

  const finalSelected = ensureMinimum(selected, scored, MIN_PRODUCTS);

  console.log(`[Recommend] Legacy: ${finalSelected.length} products from ${skincareCatalog.length} candidates`);

  return {
    products: finalSelected.map(s => s.product),
    context: formatLegacyContext(finalSelected, profile, isRoutine),
  };
}

function filterByPrice(products: Product[], budget: { min?: number; max?: number } | null): Product[] {
  if (!budget) return products;
  return products.filter(p => {
    if (budget.min !== undefined && p.price < budget.min) return false;
    if (budget.max !== undefined && p.price > budget.max) return false;
    return true;
  });
}

function filterAllergens(products: Product[], allergies: string[]): Product[] {
  if (!allergies || allergies.length === 0) return products;
  const allergyLower = allergies.map(a => a.toLowerCase().trim());
  return products.filter(product => {
    const allIngredients = [...(product.ingredients || []), ...(product.keyIngredients || [])].map(i => i.toLowerCase());
    return !allergyLower.some(allergy => allIngredients.some(ing => ing.includes(allergy) || allergy.includes(ing)));
  });
}

function scoreProduct(product: Product, profile: CollectedInfo, queries: string[]): ScoredProduct {
  const routineStep = getRoutineStep(product.category);
  const skinScore = scoreSkinType(product, profile.skinType);
  const concernResult = scoreConcerns(product, profile.concerns);
  const queryScore = scoreQueryRelevance(product, queries);
  const popScore = scorePopularity(product);

  const total =
    skinScore * LEGACY_WEIGHTS.skinType +
    concernResult.score * LEGACY_WEIGHTS.concern +
    0.5 * LEGACY_WEIGHTS.similarity +
    queryScore * LEGACY_WEIGHTS.query +
    popScore * LEGACY_WEIGHTS.popularity;

  return {
    product,
    score: Math.round(total * 100) / 100,
    routineStep: routineStep || 'treat',
    matchedIngredients: concernResult.matchedIngredients,
  };
}

function scoreSkinType(product: Product, skinType: string | null): number {
  if (!skinType) return 0.5;
  const suitable = getEffectiveSuitableFor(product.suitableFor, product.ingredients || []).map(s => s.toLowerCase());
  if (suitable.includes(skinType.toLowerCase())) return 1.0;
  if (suitable.includes('all') || suitable.length === 0) return 0.5;
  const guide = SKIN_TYPE_INGREDIENT_GUIDE.find(g => g.skinType === skinType);
  if (!guide) return 0.3;
  const ingredients = (product.ingredients || []).map(i => i.toLowerCase());
  return guide.avoid.some(a => ingredients.some(i => i.includes(a.toLowerCase()))) ? 0.1 : 0.4;
}

function scoreConcerns(product: Product, concerns: string[]): { score: number; matchedIngredients: string[] } {
  if (!concerns || concerns.length === 0) return { score: 0.5, matchedIngredients: [] };
  const productIngredients = [
    ...getEffectiveKeyIngredients(product.keyIngredients, product.ingredients || []),
    ...(product.ingredients || []),
  ].map(i => i.toLowerCase());

  let totalMatch = 0;
  let totalAvoid = 0;
  const matched: string[] = [];
  for (const concern of concerns) {
    const mapping = CONCERN_INGREDIENT_MAP.find(c => c.concern === concern);
    if (!mapping) continue;
    for (const best of mapping.bestIngredients) {
      if (productIngredients.some(pi => pi.includes(best.toLowerCase()))) {
        totalMatch++;
        if (!matched.includes(best)) matched.push(best);
      }
    }
    totalAvoid += mapping.avoidIngredients.filter(avoid =>
      productIngredients.some(pi => pi.includes(avoid.toLowerCase()))
    ).length;
  }
  const maxPossible = concerns.length * 4;
  return {
    score: Math.max(0, (maxPossible > 0 ? Math.min(totalMatch / maxPossible, 1.0) : 0) - Math.min(totalAvoid * 0.15, 0.5)),
    matchedIngredients: matched.slice(0, 3),
  };
}

function scoreQueryRelevance(product: Product, queries: string[]): number {
  if (!queries || queries.length === 0) return 0.5;
  const productText = [product.name, product.brand, product.category, ...(product.keyIngredients || []), ...(product.features || [])].filter(Boolean).join(' ').toLowerCase();
  let bestScore = 0;
  for (const query of queries) {
    const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
    if (words.length === 0) continue;
    bestScore = Math.max(bestScore, words.filter(w => productText.includes(w)).length / words.length);
  }
  return bestScore;
}

function scorePopularity(product: Product): number {
  const rating = product.rating || 0;
  const reviews = product.reviewCount || 0;
  if (rating === 0 && reviews === 0) return 0.3;
  return (rating / 5) * 0.6 + Math.min(Math.log10(reviews + 1) / 4, 1.0) * 0.4;
}

function selectByRoutineStep(scored: ScoredProduct[], perStep: number): ScoredProduct[] {
  const grouped: Record<RoutineStep, ScoredProduct[]> = { cleanse: [], tone: [], treat: [], moisturize: [], protect: [] };
  for (const item of scored) {
    if (grouped[item.routineStep]) grouped[item.routineStep].push(item);
  }
  const selected: ScoredProduct[] = [];
  for (const step of ROUTINE_STEPS_ORDERED) {
    selected.push(...grouped[step].sort((a, b) => b.score - a.score).slice(0, perStep));
  }
  return selected;
}

function selectTopProducts(scored: ScoredProduct[], count: number): ScoredProduct[] {
  return [...scored].sort((a, b) => b.score - a.score).slice(0, count);
}

function ensureMinimum(selected: ScoredProduct[], allScored: ScoredProduct[], min: number): ScoredProduct[] {
  if (selected.length >= min) return selected;
  const selectedIds = new Set(selected.map(s => s.product.id));
  const remaining = [...allScored].filter(s => !selectedIds.has(s.product.id)).sort((a, b) => b.score - a.score);
  return [...selected, ...remaining.slice(0, min - selected.length)];
}

function formatLegacyContext(selected: ScoredProduct[], profile: CollectedInfo, isRoutine: boolean): string {
  if (selected.length === 0) return 'No matching products found.';
  const skinType = profile.skinType || 'normal';
  const concerns = profile.concerns.join(', ') || 'general';
  const lines: string[] = [];
  if (isRoutine) {
    lines.push(`ROUTINE for ${skinType} skin + ${concerns}:`);
    let rank = 0;
    for (const step of ROUTINE_STEPS_ORDERED) {
      for (const sp of selected.filter(s => s.routineStep === step)) {
        rank++;
        const p = sp.product;
        const key = sp.matchedIngredients.length > 0 ? sp.matchedIngredients.join(',') : (p.keyIngredients || []).slice(0, 2).join(',') || 'N/A';
        lines.push(`rank${rank} ${step.toUpperCase()}: ${p.brand || ''} ${p.name}|$${p.price}|(${key}) ★${sp.score}`);
      }
    }
  } else {
    lines.push(`TOP picks for ${skinType} skin + ${concerns}:`);
    selected.forEach((sp, i) => {
      const p = sp.product;
      const key = sp.matchedIngredients.length > 0 ? sp.matchedIngredients.join(',') : (p.keyIngredients || []).slice(0, 2).join(',') || 'N/A';
      lines.push(`rank${i + 1}: ${p.brand || ''} ${p.name}|$${p.price}|${p.category}|(${key}) ★${sp.score}`);
    });
  }
  lines.push('NOTE: rank1 = best match. For alternatives, recommend from lower ranks.');
  return lines.join('\n');
}
