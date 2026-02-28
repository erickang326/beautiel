/**
 * Baumann Skin Type Product Matching Service
 *
 * Dynamically matches products from the catalog to a user's Baumann skin type.
 * Produces a 5-step K-Beauty routine with 2 recommended products per step.
 *
 * Scoring factors:
 * 1. Ingredient-axis compatibility (primary signal)
 * 2. suitableFor / legacy skin type match
 * 3. Step-specific texture/keyword preferences
 * 4. Partner product priority boost (바르고바른 etc.)
 * 5. Product quality signals (rating, enrichment status)
 */

import type { BaumannSkinType, BaumannAxes, AxisCompatibility } from '@/types/baumann';
import { parseBaumannType, scoreBaumannMatch, toLegacySkinType } from '@/types/baumann';
import type { DisplayProduct } from '@/services/unifiedProductService';
import {
  ROUTINE_STEPS,
  CATEGORY_TO_STEP,
  PARTNER_PRODUCT_OVERRIDES,
  scoreIngredientsForAxes,
  getStepPreferences,
  type RoutineStepId,
  type MatchedProduct,
  type RoutineStep,
  type BaumannRoutine,
} from '@/config/baumann-routines';

// ============================================
// Constants
// ============================================

/** Weights for different scoring signals */
const SCORING_WEIGHTS = {
  ingredientMatch: 0.45,  // Ingredient-axis compatibility
  suitableForMatch: 0.20, // Legacy suitableFor field match
  keywordMatch: 0.15,     // Name/description keyword preferences
  qualitySignal: 0.10,    // Rating, enrichment, image availability
  partnerBoost: 0.10,     // Partner product priority (only when active)
};

/** Probability of partner products getting a boost (1/5 = 20%) */
const PARTNER_BOOST_PROBABILITY = 0.2;

// ============================================
// Internal helpers
// ============================================

/** Normalize category string to match ProductCategory values */
function normalizeCategory(category?: string): string {
  if (!category) return '';
  const lower = category.toLowerCase().trim();

  // Common variations
  const categoryMap: Record<string, string> = {
    'cleanser': 'Cleanser',
    'cleansing': 'Cleanser',
    'foam': 'Cleanser',
    'toner': 'Toner',
    'skin': 'Toner',
    'mist': 'Mist',
    'serum': 'Serum',
    'ampoule': 'Ampoule',
    'essence': 'Essence',
    'moisturizer': 'Moisturizer',
    'cream': 'Cream',
    'emulsion': 'Emulsion',
    'lotion': 'Emulsion',
    'sunscreen': 'Sunscreen',
    'sun': 'Sunscreen',
    'spf': 'Sunscreen',
    'mask': 'Mask',
    'eye care': 'Eye Care',
    'lip care': 'Lip Care',
    'peeling': 'Peeling',
  };

  for (const [key, value] of Object.entries(categoryMap)) {
    if (lower.includes(key)) return value;
  }

  // Return original with first letter capitalized
  return category.charAt(0).toUpperCase() + category.slice(1);
}

/** Parse ingredient string into array */
function parseIngredients(product: DisplayProduct): string[] {
  const result: string[] = [];
  if (product.ingredients) {
    result.push(...product.ingredients.split(',').map(s => s.trim()).filter(Boolean));
  }
  return result;
}

/** Calculate keyword match score for step preferences */
function scoreKeywordMatch(
  product: DisplayProduct,
  preferKeywords: string[],
  avoidKeywords: string[],
): number {
  const text = [
    product.name,
    product.koreanName,
    ...(product.features || []),
    product.ingredients || '',
  ].join(' ').toLowerCase();

  let score = 0.5; // Start neutral

  for (const kw of preferKeywords) {
    if (text.includes(kw.toLowerCase())) {
      score += 0.1;
    }
  }

  for (const kw of avoidKeywords) {
    if (text.includes(kw.toLowerCase())) {
      score -= 0.15;
    }
  }

  return Math.max(0, Math.min(1, score));
}

/** Calculate quality signal score */
function scoreQuality(product: DisplayProduct): number {
  let score = 0.3; // Base

  // Has image
  if (product.imageUrl && !product.imageUrl.includes('placeholder')) {
    score += 0.2;
  }

  // Has key ingredients data (enriched product)
  if (product.keyIngredients && product.keyIngredients.length > 0) {
    score += 0.15;
  }

  // Has description
  if (product.description && product.description.length > 20) {
    score += 0.1;
  }

  // In stock (preferred over info-only)
  if (product.status === 'in_stock') {
    score += 0.15;
  }

  // Has price > 0
  if (product.price > 0) {
    score += 0.1;
  }

  return Math.min(1, score);
}

/**
 * Check partner product override and return boost.
 * @param partnerActive - Whether partner boost is active this session (random 1/5 roll)
 */
function getPartnerBoost(
  product: DisplayProduct,
  baumannType: BaumannSkinType,
  step: RoutineStepId,
  partnerActive: boolean,
): { boost: number; isPartner: boolean; axisOverride?: AxisCompatibility } {
  const nameLower = product.name.toLowerCase();
  const brandLower = (product.brand || '').toLowerCase();

  for (const override of PARTNER_PRODUCT_OVERRIDES) {
    if (
      nameLower.includes(override.namePattern.toLowerCase()) &&
      brandLower.includes(override.brand.toLowerCase()) &&
      override.step === step
    ) {
      // This IS a partner product, but boost only applies when partnerActive
      if (!partnerActive) {
        return { boost: 0, isPartner: true };
      }

      const isIdealType = override.bestForTypes.includes(baumannType);
      const boost = isIdealType
        ? override.priorityBoost * 1.5
        : override.priorityBoost * 0.5;

      return { boost, isPartner: true, axisOverride: override.axisCompatibility };
    }
  }

  return { boost: 0, isPartner: false };
}

// ============================================
// Main matching functions
// ============================================

/**
 * Score a single product against a Baumann type for a specific routine step.
 * @param partnerActive - Whether partner boost is active (random 1/5 per session)
 */
export function scoreProduct(
  product: DisplayProduct,
  baumannType: BaumannSkinType,
  axes: BaumannAxes,
  step: RoutineStepId,
  partnerActive: boolean,
): number {
  // 1. Ingredient-axis compatibility
  const ingredients = parseIngredients(product);
  const partner = getPartnerBoost(product, baumannType, step, partnerActive);

  // Use partner axis override only when boost is active, otherwise calculate from ingredients
  const axisCompat = (partnerActive && partner.axisOverride)
    ? partner.axisOverride
    : scoreIngredientsForAxes(ingredients, product.keyIngredients);

  const ingredientScore = scoreBaumannMatch(axes, axisCompat);

  // 2. suitableFor match
  let suitableScore = 0.5; // Neutral
  if (product.suitableFor && product.suitableFor.length > 0) {
    const legacyType = toLegacySkinType(axes);
    const suitableLower = product.suitableFor.map(s => s.toLowerCase());
    if (suitableLower.includes(legacyType.toLowerCase()) || suitableLower.includes('all')) {
      suitableScore = 0.9;
    } else if (
      // Partial matches
      (axes.hydration === 'D' && suitableLower.includes('dry')) ||
      (axes.hydration === 'O' && suitableLower.includes('oily')) ||
      (axes.sensitivity === 'S' && suitableLower.includes('sensitive'))
    ) {
      suitableScore = 0.7;
    }
  }

  // 3. Keyword match
  const prefs = getStepPreferences(axes, step);
  const keywordScore = scoreKeywordMatch(product, prefs.preferKeywords, prefs.avoidKeywords);

  // 4. Quality signal
  const qualityScore = scoreQuality(product);

  // 5. Partner boost (0 when not active)
  const partnerScore = partner.boost;

  // Weighted combination
  const finalScore =
    SCORING_WEIGHTS.ingredientMatch * ingredientScore +
    SCORING_WEIGHTS.suitableForMatch * suitableScore +
    SCORING_WEIGHTS.keywordMatch * keywordScore +
    SCORING_WEIGHTS.qualitySignal * qualityScore +
    SCORING_WEIGHTS.partnerBoost * partnerScore;

  return Math.max(0, Math.min(1, finalScore));
}

/**
 * Match products to a Baumann type routine.
 * Returns a complete 5-step routine with top products per step.
 *
 * Partner products (바르고바른 etc.) get a boost with ~20% probability.
 * This keeps recommendations feeling organic rather than promotional.
 */
export function matchProductsToRoutine(
  baumannType: BaumannSkinType,
  products: DisplayProduct[],
  overridePerStep?: number,
): BaumannRoutine {
  const axes = parseBaumannType(baumannType);

  // Roll the dice: partner products get boosted ~1 in 5 times
  const partnerActive = Math.random() < PARTNER_BOOST_PROBABILITY;

  const routine: BaumannRoutine = {
    baumannType,
    axes,
    steps: [],
    generatedAt: new Date().toISOString(),
  };

  for (const stepDef of ROUTINE_STEPS) {
    // Filter products matching this step's categories
    const stepProducts = products.filter(p => {
      const normalizedCat = normalizeCategory(p.category);
      return stepDef.categories.includes(normalizedCat as any);
    });

    // Score each product
    const scored = stepProducts.map(p => ({
      product: p,
      score: scoreProduct(p, baumannType, axes, stepDef.id, partnerActive),
    }));

    // Sort by score (descending)
    scored.sort((a, b) => b.score - a.score);

    // Pick top N per step, ensuring diversity (no duplicate brands if possible)
    const perStep = overridePerStep ?? stepDef.productsPerStep;
    const picked: MatchedProduct[] = [];
    const usedBrands = new Set<string>();

    for (const item of scored) {
      if (picked.length >= perStep) break;

      const brand = (item.product.brand || 'unknown').toLowerCase();

      // Allow same brand only if we can't fill the slots otherwise
      if (usedBrands.has(brand) && picked.length < perStep - 1) {
        // Try to find a different brand first (continue scanning)
        continue;
      }

      picked.push({
        productId: item.product.barcode,
        productName: item.product.name,
        brand: item.product.brand || '',
        category: item.product.category || '',
        price: item.product.price,
        imageUrl: item.product.imageUrl,
        score: Math.round(item.score * 100) / 100,
        isPartnerProduct: getPartnerBoost(item.product, baumannType, stepDef.id, partnerActive).isPartner,
      });
      usedBrands.add(brand);
    }

    // If we missed some due to brand diversity, fill remaining from top scores
    if (picked.length < perStep) {
      for (const item of scored) {
        if (picked.length >= perStep) break;
        if (picked.some(p => p.productId === item.product.barcode)) continue;

        picked.push({
          productId: item.product.barcode,
          productName: item.product.name,
          brand: item.product.brand || '',
          category: item.product.category || '',
          price: item.product.price,
          imageUrl: item.product.imageUrl,
          score: Math.round(item.score * 100) / 100,
          isPartnerProduct: getPartnerBoost(item.product, baumannType, stepDef.id, partnerActive).isPartner,
        });
      }
    }

    routine.steps.push({
      step: stepDef,
      products: picked,
    });
  }

  return routine;
}

/**
 * Generate routines for all 16 Baumann types.
 * Useful for pre-generating and caching.
 */
export function generateAllRoutines(
  products: DisplayProduct[],
): Record<BaumannSkinType, BaumannRoutine> {
  const allTypes: BaumannSkinType[] = [
    'DSPT', 'DSPW', 'DSNT', 'DSNW',
    'DRPT', 'DRPW', 'DRNT', 'DRNW',
    'OSPT', 'OSPW', 'OSNT', 'OSNW',
    'ORPT', 'ORPW', 'ORNT', 'ORNW',
  ];

  const result = {} as Record<BaumannSkinType, BaumannRoutine>;
  for (const type of allTypes) {
    result[type] = matchProductsToRoutine(type, products);
  }
  return result;
}

/**
 * Get a quick summary of matched products for display.
 */
export function getRoutineSummary(routine: BaumannRoutine): {
  totalProducts: number;
  filledSteps: number;
  totalSteps: number;
  partnerProductCount: number;
  averageScore: number;
} {
  let totalProducts = 0;
  let partnerCount = 0;
  let scoreSum = 0;
  let filledSteps = 0;

  for (const step of routine.steps) {
    totalProducts += step.products.length;
    if (step.products.length > 0) filledSteps++;
    for (const p of step.products) {
      scoreSum += p.score;
      if (p.isPartnerProduct) partnerCount++;
    }
  }

  return {
    totalProducts,
    filledSteps,
    totalSteps: routine.steps.length,
    partnerProductCount: partnerCount,
    averageScore: totalProducts > 0 ? Math.round((scoreSum / totalProducts) * 100) / 100 : 0,
  };
}
