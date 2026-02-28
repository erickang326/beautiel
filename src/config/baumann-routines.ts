/**
 * Baumann Routine Configuration
 *
 * Defines:
 * 1. K-Beauty 5-step routine structure (category mapping per step)
 * 2. Ingredient → Baumann axis compatibility scoring
 * 3. Per-type step preferences (texture, ingredient emphasis)
 * 4. Partner product priority overrides (바르고바른 etc.)
 */

import type { ProductCategory } from '@/types/product';
import type { BaumannSkinType, BaumannAxes, AxisCompatibility } from '@/types/baumann';
import { parseBaumannType } from '@/types/baumann';

// ============================================
// Routine step definitions
// ============================================

export type RoutineStepId = 'cleanse' | 'tone' | 'treat' | 'moisturize' | 'protect';

export interface RoutineStepDef {
  id: RoutineStepId;
  label: string;
  icon: string;
  /** Product categories that belong to this step */
  categories: ProductCategory[];
  /** Number of products to recommend per step */
  productsPerStep: number;
}

export const ROUTINE_STEPS: RoutineStepDef[] = [
  {
    id: 'cleanse',
    label: 'Cleanse',
    icon: 'water_drop',
    categories: ['Cleanser'],
    productsPerStep: 2,
  },
  {
    id: 'tone',
    label: 'Tone',
    icon: 'opacity',
    categories: ['Toner', 'Mist'],
    productsPerStep: 2,
  },
  {
    id: 'treat',
    label: 'Treat',
    icon: 'science',
    categories: ['Serum', 'Ampoule', 'Essence', 'Peeling'],
    productsPerStep: 2,
  },
  {
    id: 'moisturize',
    label: 'Moisturize',
    icon: 'spa',
    categories: ['Moisturizer', 'Cream', 'Emulsion'],
    productsPerStep: 2,
  },
  {
    id: 'protect',
    label: 'Protect',
    icon: 'wb_sunny',
    categories: ['Sunscreen'],
    productsPerStep: 2,
  },
];

/** Quick lookup: category → routine step */
export const CATEGORY_TO_STEP: Partial<Record<ProductCategory, RoutineStepId>> = {};
for (const step of ROUTINE_STEPS) {
  for (const cat of step.categories) {
    CATEGORY_TO_STEP[cat] = step.id;
  }
}

// ============================================
// Ingredient → Axis compatibility mapping
// ============================================

/**
 * Maps normalized ingredient keywords to their axis compatibility scores.
 *
 * Score convention (per axis):
 *   -1.0 = strongly suits first option (D, S, P, W)
 *   +1.0 = strongly suits second option (O, R, N, T)
 *    0.0 = neutral
 *
 * Only the dominant axes for each ingredient are listed;
 * unlisted axes default to 0.
 */
export interface IngredientAxisEntry {
  keywords: string[];
  axes: Partial<AxisCompatibility>;
}

export const INGREDIENT_AXIS_MAP: IngredientAxisEntry[] = [
  // ── Hydration: Dry-friendly (negative) ──
  {
    keywords: ['hyaluronic acid', 'sodium hyaluronate'],
    axes: { hydration: -0.7 },
  },
  {
    keywords: ['ceramide', 'ceramides'],
    axes: { hydration: -0.8, sensitivity: -0.3 },
  },
  {
    keywords: ['squalane', 'squalene'],
    axes: { hydration: -0.6 },
  },
  {
    keywords: ['shea butter', 'butyrospermum parkii'],
    axes: { hydration: -0.9 },
  },
  {
    keywords: ['glycerin'],
    axes: { hydration: -0.4 },
  },
  {
    keywords: ['snail', 'snail mucin', 'snail secretion filtrate'],
    axes: { hydration: -0.6, wrinkle: -0.3 },
  },
  {
    keywords: ['panthenol', 'vitamin b5', 'dexpanthenol', 'd-panthenol'],
    axes: { hydration: -0.5, sensitivity: -0.5 },
  },
  {
    keywords: ['beta-glucan', 'beta glucan'],
    axes: { hydration: -0.4, sensitivity: -0.4 },
  },
  {
    keywords: ['collagen'],
    axes: { hydration: -0.5, wrinkle: -0.4 },
  },
  {
    keywords: ['jojoba oil', 'jojoba'],
    axes: { hydration: -0.5 },
  },

  // ── Hydration: Oily-friendly (positive) ──
  {
    keywords: ['salicylic acid', 'bha'],
    axes: { hydration: 0.6, sensitivity: 0.4 },
  },
  {
    keywords: ['zinc pca', 'zinc'],
    axes: { hydration: 0.5 },
  },
  {
    keywords: ['clay', 'kaolin', 'bentonite'],
    axes: { hydration: 0.7 },
  },
  {
    keywords: ['witch hazel', 'hamamelis'],
    axes: { hydration: 0.5, sensitivity: 0.3 },
  },

  // ── Sensitivity: Sensitive-friendly (negative) ──
  {
    keywords: ['centella asiatica', 'cica', 'madecassoside', 'asiaticoside'],
    axes: { sensitivity: -0.8 },
  },
  {
    keywords: ['aloe vera', 'aloe barbadensis'],
    axes: { sensitivity: -0.5, hydration: -0.2 },
  },
  {
    keywords: ['allantoin'],
    axes: { sensitivity: -0.5 },
  },
  {
    keywords: ['oat', 'avena sativa', 'colloidal oatmeal'],
    axes: { sensitivity: -0.6 },
  },
  {
    keywords: ['mugwort', 'artemisia'],
    axes: { sensitivity: -0.6 },
  },
  {
    keywords: ['bisabolol'],
    axes: { sensitivity: -0.5 },
  },
  {
    keywords: ['chamomile', 'matricaria'],
    axes: { sensitivity: -0.4 },
  },

  // ── Sensitivity: Resistant-friendly (positive, strong actives) ──
  {
    keywords: ['retinol', 'retinal', 'retinaldehyde', 'retinoic'],
    axes: { sensitivity: 0.7, wrinkle: -0.9 },
  },
  {
    keywords: ['glycolic acid', 'aha'],
    axes: { sensitivity: 0.5, wrinkle: -0.3, pigmentation: -0.3 },
  },
  {
    keywords: ['lactic acid'],
    axes: { sensitivity: 0.3, wrinkle: -0.2, pigmentation: -0.2 },
  },
  {
    keywords: ['benzoyl peroxide'],
    axes: { sensitivity: 0.8, hydration: 0.3 },
  },

  // ── Pigmentation: Pigmented-friendly (negative) ──
  {
    keywords: ['niacinamide', 'nicotinamide', 'vitamin b3'],
    axes: { pigmentation: -0.7, hydration: 0.2 },
  },
  {
    keywords: ['vitamin c', 'ascorbic acid', 'ascorbyl', 'map', 'ethyl ascorbic'],
    axes: { pigmentation: -0.7, wrinkle: -0.3 },
  },
  {
    keywords: ['arbutin', 'alpha-arbutin', 'alpha arbutin'],
    axes: { pigmentation: -0.9 },
  },
  {
    keywords: ['tranexamic acid'],
    axes: { pigmentation: -0.8 },
  },
  {
    keywords: ['licorice', 'licorice root', 'glabridin', 'glycyrrhiza'],
    axes: { pigmentation: -0.6, sensitivity: -0.2 },
  },
  {
    keywords: ['kojic acid'],
    axes: { pigmentation: -0.7, sensitivity: 0.3 },
  },
  {
    keywords: ['rice', 'rice extract', 'rice bran', 'oryza sativa'],
    axes: { pigmentation: -0.4 },
  },
  {
    keywords: ['azelaic acid'],
    axes: { pigmentation: -0.6, sensitivity: -0.2 },
  },

  // ── Wrinkle: Wrinkle-friendly (negative) ──
  {
    keywords: ['peptide', 'peptides', 'matrixyl', 'argireline', 'copper peptide'],
    axes: { wrinkle: -0.8 },
  },
  {
    keywords: ['adenosine'],
    axes: { wrinkle: -0.7 },
  },
  {
    keywords: ['ginseng', 'panax ginseng', 'red ginseng'],
    axes: { wrinkle: -0.5 },
  },
  {
    keywords: ['egf', 'epidermal growth factor'],
    axes: { wrinkle: -0.6 },
  },
  {
    keywords: ['bakuchiol'],
    axes: { wrinkle: -0.7, sensitivity: -0.3 },
  },
  {
    keywords: ['coenzyme q10', 'ubiquinone'],
    axes: { wrinkle: -0.5 },
  },
  {
    keywords: ['resveratrol'],
    axes: { wrinkle: -0.5, pigmentation: -0.2 },
  },

  // ── Multi-axis: Common K-Beauty ingredients ──
  {
    keywords: ['green tea', 'camellia sinensis', 'egcg'],
    axes: { sensitivity: -0.3, hydration: 0.3 },
  },
  {
    keywords: ['propolis'],
    axes: { sensitivity: -0.3, hydration: -0.3 },
  },
  {
    keywords: ['tea tree', 'melaleuca alternifolia'],
    axes: { hydration: 0.4, sensitivity: 0.2 },
  },
  {
    keywords: ['fermented', 'galactomyces', 'saccharomyces', 'bifida'],
    axes: { pigmentation: -0.3, hydration: -0.2 },
  },
  {
    keywords: ['turmeric', 'curcuma'],
    axes: { pigmentation: -0.4 },
  },
];

// ============================================
// Ingredient scoring function
// ============================================

/**
 * Calculate axis compatibility score from a product's ingredient list.
 * Matches ingredient strings against INGREDIENT_AXIS_MAP keywords.
 */
export function scoreIngredientsForAxes(
  ingredients: string[],
  keyIngredients?: string[],
): AxisCompatibility {
  const scores = { hydration: 0, sensitivity: 0, pigmentation: 0, wrinkle: 0 };
  const counts = { hydration: 0, sensitivity: 0, pigmentation: 0, wrinkle: 0 };

  // Combine and normalize ingredient text
  const allIngredients = [...ingredients, ...(keyIngredients || [])];
  const normalizedText = allIngredients.map(i => i.toLowerCase()).join(' | ');

  for (const entry of INGREDIENT_AXIS_MAP) {
    const matched = entry.keywords.some(kw => normalizedText.includes(kw));
    if (!matched) continue;

    for (const axis of ['hydration', 'sensitivity', 'pigmentation', 'wrinkle'] as const) {
      const val = entry.axes[axis];
      if (val !== undefined) {
        scores[axis] += val;
        counts[axis]++;
      }
    }
  }

  // Average per axis, clamped to [-1, 1]
  const clamp = (v: number) => Math.max(-1, Math.min(1, v));
  return {
    hydration: counts.hydration > 0 ? clamp(scores.hydration / counts.hydration) : 0,
    sensitivity: counts.sensitivity > 0 ? clamp(scores.sensitivity / counts.sensitivity) : 0,
    pigmentation: counts.pigmentation > 0 ? clamp(scores.pigmentation / counts.pigmentation) : 0,
    wrinkle: counts.wrinkle > 0 ? clamp(scores.wrinkle / counts.wrinkle) : 0,
  };
}

// ============================================
// Partner product overrides (바르고바른 etc.)
// ============================================

/**
 * Priority overrides for partner brand products.
 * These products are placed at the top of matching results
 * for the specified Baumann types + routine steps.
 */
export interface PartnerProductOverride {
  /** Partial match against product name (case-insensitive) */
  namePattern: string;
  /** Brand name (exact match, case-insensitive) */
  brand: string;
  /** Which routine step this product belongs to */
  step: RoutineStepId;
  /** Manual axis compatibility (overrides ingredient-based scoring) */
  axisCompatibility: AxisCompatibility;
  /** Baumann types where this product is especially recommended */
  bestForTypes: BaumannSkinType[];
  /** Extra priority boost (0-1, added to score) */
  priorityBoost: number;
}

export const PARTNER_PRODUCT_OVERRIDES: PartnerProductOverride[] = [
  // ── 바르고바른 Daily Water-in Cream ──
  {
    namePattern: 'daily water-in cream',
    brand: 'bargo barun',
    step: 'moisturize',
    axisCompatibility: {
      hydration: -0.6,     // Hydrating cream — good for Dry
      sensitivity: -0.3,   // Gentle formula
      pigmentation: 0,     // Neutral
      wrinkle: 0,          // Neutral
    },
    bestForTypes: ['DSPT', 'DSNT', 'DSPW', 'DSNW', 'DRPT', 'DRNT', 'DRPW', 'DRNW'],
    priorityBoost: 0.15,
  },
  // ── 바르고바른 Niacinamide Essence ──
  {
    namePattern: 'niacinamide essence',
    brand: 'bargo barun',
    step: 'treat',
    axisCompatibility: {
      hydration: 0.2,       // Slightly oily-friendly (oil control)
      sensitivity: 0.1,     // Generally well-tolerated
      pigmentation: -0.8,   // Strong brightening
      wrinkle: 0,           // Neutral
    },
    bestForTypes: ['DSPT', 'DSPW', 'DRPT', 'DRPW', 'OSPT', 'OSPW', 'ORPT', 'ORPW'],
    priorityBoost: 0.15,
  },
  // ── 바르고바른 Arbutin Essence ──
  {
    namePattern: 'arbutin essence',
    brand: 'bargo barun',
    step: 'treat',
    axisCompatibility: {
      hydration: 0,          // Neutral
      sensitivity: -0.2,     // Gentle brightener
      pigmentation: -0.9,    // Very strong brightening
      wrinkle: 0,            // Neutral
    },
    bestForTypes: ['DSPT', 'DSPW', 'DRPT', 'DRPW', 'OSPT', 'OSPW', 'ORPT', 'ORPW'],
    priorityBoost: 0.15,
  },
  // ── 바르고바른 AHA BHA FAHA Essence ──
  {
    namePattern: 'aha bha',
    brand: 'bargo barun',
    step: 'treat',
    axisCompatibility: {
      hydration: 0.3,        // Slightly oily-friendly
      sensitivity: 0.6,      // Strong actives — Resistant types only
      pigmentation: -0.3,    // Some brightening from exfoliation
      wrinkle: -0.5,         // Anti-aging exfoliation
    },
    bestForTypes: ['DRPT', 'DRPW', 'DRNT', 'DRNW', 'ORPT', 'ORPW', 'ORNT', 'ORNW'],
    priorityBoost: 0.15,
  },
];

// ============================================
// Per-type step preferences
// ============================================

/**
 * For each Baumann type, define texture/formulation preferences per step.
 * Used to further refine matching (e.g., Dry types prefer cream cleanser,
 * Oily types prefer foam/gel cleanser).
 */
export interface StepTypePreference {
  /** Keywords to prefer in product name/description */
  preferKeywords: string[];
  /** Keywords to avoid in product name/description */
  avoidKeywords: string[];
}

/**
 * Get step preferences for a Baumann type.
 * Uses the axes to determine texture/formulation preferences.
 */
export function getStepPreferences(
  axes: BaumannAxes,
  step: RoutineStepId,
): StepTypePreference {
  const isDry = axes.hydration === 'D';
  const isSensitive = axes.sensitivity === 'S';

  switch (step) {
    case 'cleanse':
      if (isDry && isSensitive) {
        return {
          preferKeywords: ['milk', 'cream', 'oil', 'balm', 'gentle', 'low ph'],
          avoidKeywords: ['foam', 'scrub', 'deep clean'],
        };
      }
      if (isDry) {
        return {
          preferKeywords: ['cream', 'milk', 'oil', 'hydrating', 'low ph'],
          avoidKeywords: ['scrub', 'charcoal', 'deep clean'],
        };
      }
      if (isSensitive) {
        return {
          preferKeywords: ['gentle', 'low ph', 'mild', 'gel', 'soothing'],
          avoidKeywords: ['scrub', 'charcoal', 'deep clean'],
        };
      }
      return {
        preferKeywords: ['gel', 'foam', 'low ph', 'morning'],
        avoidKeywords: [],
      };

    case 'tone':
      if (isDry) {
        return {
          preferKeywords: ['hydrating', 'moisture', 'ceramide', 'hyaluronic'],
          avoidKeywords: ['astringent', 'alcohol', 'pore', 'mattifying'],
        };
      }
      if (isSensitive) {
        return {
          preferKeywords: ['calming', 'soothing', 'centella', 'cica', 'gentle'],
          avoidKeywords: ['acid', 'exfoliat', 'peel'],
        };
      }
      return {
        preferKeywords: ['toner', 'balancing'],
        avoidKeywords: [],
      };

    case 'treat':
      return {
        preferKeywords: ['serum', 'essence', 'ampoule', 'treatment'],
        avoidKeywords: [],
      };

    case 'moisturize':
      if (isDry) {
        return {
          preferKeywords: ['cream', 'rich', 'barrier', 'ceramide', 'intensive'],
          avoidKeywords: ['gel', 'oil-free', 'mattif'],
        };
      }
      return {
        preferKeywords: ['gel', 'lightweight', 'water', 'lotion'],
        avoidKeywords: ['heavy', 'rich', 'thick'],
      };

    case 'protect':
      if (isSensitive) {
        return {
          preferKeywords: ['mineral', 'physical', 'zinc oxide', 'gentle', 'cica'],
          avoidKeywords: ['chemical', 'fragrance'],
        };
      }
      return {
        preferKeywords: ['lightweight', 'no white cast'],
        avoidKeywords: [],
      };
  }
}

// ============================================
// Routine template type (output)
// ============================================

export interface MatchedProduct {
  /** Product ID (barcode or firestore ID) */
  productId: string;
  productName: string;
  brand: string;
  category: string;
  price: number;
  imageUrl: string;
  /** Compatibility score (0-1) */
  score: number;
  /** Whether this was boosted by a partner override */
  isPartnerProduct: boolean;
}

export interface RoutineStep {
  step: RoutineStepDef;
  products: MatchedProduct[];
}

export interface BaumannRoutine {
  baumannType: BaumannSkinType;
  axes: BaumannAxes;
  steps: RoutineStep[];
  generatedAt: string;
}

/**
 * Create an empty routine structure for a given type.
 */
export function createEmptyRoutine(baumannType: BaumannSkinType): BaumannRoutine {
  return {
    baumannType,
    axes: parseBaumannType(baumannType),
    steps: ROUTINE_STEPS.map(step => ({
      step,
      products: [],
    })),
    generatedAt: new Date().toISOString(),
  };
}
