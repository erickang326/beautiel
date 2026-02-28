/**
 * Curated Recommendation Picks
 * Pre-ranked products per skin type x routine step
 *
 * Strategy:
 *   1. Curated picks provide ranked product suggestions per skin type
 *   2. Recommendation engine matches these against actual catalog
 *   3. Scoring engine fills gaps where curated picks are insufficient
 *
 * HOW TO UPDATE:
 *   - Product names use partial matching (case-insensitive) against catalog
 *   - Add more products as the catalog grows
 *   - Rank 1 = top priority, shown first
 */

import { RoutineStep } from '@/ai/types/consultation.types';

export interface CuratedPick {
  rank: number;        // 1-5 priority (1 = best)
  productName: string; // Partial name for matching against catalog
  why: string;         // Reason for recommendation (included in AI context)
}

export interface SkinTypeCuration {
  skinType: string;    // lowercase: 'dry' | 'oily' | 'combination' | 'sensitive' | 'normal'
  picks: Partial<Record<RoutineStep, CuratedPick[]>>;
}

/**
 * Curated product picks per skin type
 * Products are matched by partial name (case-insensitive) against the catalog
 */
export const CURATED_PICKS: SkinTypeCuration[] = [
  // ============================================
  // DRY SKIN
  // ============================================
  {
    skinType: 'dry',
    picks: {
      cleanse: [
        { rank: 1, productName: 'Low pH Good Morning Gel Cleanser', why: 'gentle low-pH formula, non-stripping for dry skin' },
      ],
      treat: [
        { rank: 1, productName: 'Advanced Snail 96 Mucin Power Essence', why: 'deep hydration with snail mucin, repairs moisture barrier' },
        { rank: 2, productName: 'Green Tea Seed Hyaluronic Serum', why: 'hyaluronic acid locks in moisture, antioxidant green tea' },
        { rank: 3, productName: 'Bakuchiol Retinol Serum', why: 'gentle retinol alternative, anti-aging without drying' },
      ],
      moisturize: [
        { rank: 1, productName: 'Red Blemish Clear Soothing Cream', why: 'rich soothing cream, centella asiatica for barrier repair' },
      ],
      protect: [
        { rank: 1, productName: 'Relief Sun: Rice + Probiotics', why: 'moisturizing sunscreen with rice extract, no white cast' },
      ],
    },
  },

  // ============================================
  // OILY SKIN
  // ============================================
  {
    skinType: 'oily',
    picks: {
      cleanse: [
        { rank: 1, productName: 'Low pH Good Morning Gel Cleanser', why: 'controls oil without over-drying, tea tree extract' },
      ],
      treat: [
        { rank: 1, productName: 'Green Tea Seed Hyaluronic Serum', why: 'lightweight hydration, green tea controls sebum' },
        { rank: 2, productName: 'Advanced Snail 96 Mucin Power Essence', why: 'oil-free hydration, snail mucin soothes acne-prone skin' },
        { rank: 3, productName: 'Bakuchiol Retinol Serum', why: 'pore-refining, gentle retinol alternative' },
      ],
      moisturize: [
        { rank: 1, productName: 'Red Blemish Clear Soothing Cream', why: 'lightweight soothing cream, calms redness from acne' },
      ],
      protect: [
        { rank: 1, productName: 'Relief Sun: Rice + Probiotics', why: 'lightweight finish, no greasy residue for oily skin' },
      ],
    },
  },

  // ============================================
  // COMBINATION SKIN
  // ============================================
  {
    skinType: 'combination',
    picks: {
      cleanse: [
        { rank: 1, productName: 'Low pH Good Morning Gel Cleanser', why: 'balanced cleansing for combo skin, low-pH gentle formula' },
      ],
      treat: [
        { rank: 1, productName: 'Advanced Snail 96 Mucin Power Essence', why: 'balances hydration across T-zone and cheeks' },
        { rank: 2, productName: 'Green Tea Seed Hyaluronic Serum', why: 'lightweight hydration for both dry and oily zones' },
        { rank: 3, productName: 'Bakuchiol Retinol Serum', why: 'anti-aging for both zones without irritation' },
      ],
      moisturize: [
        { rank: 1, productName: 'Red Blemish Clear Soothing Cream', why: 'balanced moisture, soothing for combination skin' },
      ],
      protect: [
        { rank: 1, productName: 'Relief Sun: Rice + Probiotics', why: 'comfortable wear for all skin zones, no heaviness' },
      ],
    },
  },

  // ============================================
  // SENSITIVE SKIN
  // ============================================
  {
    skinType: 'sensitive',
    picks: {
      cleanse: [
        { rank: 1, productName: 'Low pH Good Morning Gel Cleanser', why: 'ultra-gentle low-pH, minimal irritation risk' },
      ],
      treat: [
        { rank: 1, productName: 'Advanced Snail 96 Mucin Power Essence', why: 'soothing snail mucin, strengthens skin barrier' },
        { rank: 2, productName: 'Green Tea Seed Hyaluronic Serum', why: 'calming green tea, fragrance-free hydration' },
      ],
      moisturize: [
        { rank: 1, productName: 'Red Blemish Clear Soothing Cream', why: 'centella-based soothing, designed for irritated skin' },
      ],
      protect: [
        { rank: 1, productName: 'Relief Sun: Rice + Probiotics', why: 'gentle formula with probiotics, minimal irritation' },
      ],
    },
  },

  // ============================================
  // NORMAL SKIN
  // ============================================
  {
    skinType: 'normal',
    picks: {
      cleanse: [
        { rank: 1, productName: 'Low pH Good Morning Gel Cleanser', why: 'maintains skin balance, daily gentle cleanser' },
      ],
      treat: [
        { rank: 1, productName: 'Green Tea Seed Hyaluronic Serum', why: 'antioxidant protection, maintains healthy hydration' },
        { rank: 2, productName: 'Advanced Snail 96 Mucin Power Essence', why: 'skin repair and glow enhancement' },
        { rank: 3, productName: 'Bakuchiol Retinol Serum', why: 'preventive anti-aging for maintaining youthful skin' },
      ],
      moisturize: [
        { rank: 1, productName: 'Red Blemish Clear Soothing Cream', why: 'all-around moisturizer, gentle for daily use' },
      ],
      protect: [
        { rank: 1, productName: 'Relief Sun: Rice + Probiotics', why: 'daily UV protection, pleasant rice extract finish' },
      ],
    },
  },
];

/**
 * Get curated picks for a skin type and routine step
 */
export function getCuratedPicks(
  skinType: string | null,
  step: RoutineStep,
  maxRank: number = 5,
  excludeNames: string[] = [],
): CuratedPick[] {
  if (!skinType) return [];

  const curation = CURATED_PICKS.find(c => c.skinType === skinType.toLowerCase());
  if (!curation) return [];

  const picks = curation.picks[step] || [];
  return picks
    .filter(p => p.rank <= maxRank && !excludeNames.some(ex =>
      ex.toLowerCase().includes(p.productName.toLowerCase()) ||
      p.productName.toLowerCase().includes(ex.toLowerCase())
    ))
    .sort((a, b) => a.rank - b.rank);
}

/**
 * Get ALL curated picks for a skin type (across all steps)
 */
export function getAllCuratedPicks(
  skinType: string | null,
  maxRank: number = 5,
  excludeNames: string[] = [],
): { step: RoutineStep; pick: CuratedPick }[] {
  if (!skinType) return [];

  const curation = CURATED_PICKS.find(c => c.skinType === skinType.toLowerCase());
  if (!curation) return [];

  const stepOrder: RoutineStep[] = ['cleanse', 'tone', 'treat', 'moisturize', 'protect'];
  const result: { step: RoutineStep; pick: CuratedPick }[] = [];

  for (const step of stepOrder) {
    const picks = curation.picks[step] || [];
    for (const pick of picks) {
      if (pick.rank <= maxRank && !excludeNames.some(ex =>
        ex.toLowerCase().includes(pick.productName.toLowerCase()) ||
        pick.productName.toLowerCase().includes(ex.toLowerCase())
      )) {
        result.push({ step, pick });
      }
    }
  }

  return result;
}

// ============================================
// Legacy compatibility exports
// ============================================

export interface RecommendationTemplate {
  id: string;
  skinType: string;
  concerns: string[];
  label: string;
  products: Partial<Record<RoutineStep, string[]>>;
}

/**
 * Find matching template (legacy compatibility)
 * Delegates to curated picks system
 */
export function findMatchingTemplate(
  skinType: string | null,
  concerns: string[],
): RecommendationTemplate | null {
  if (!skinType) return null;

  const curation = CURATED_PICKS.find(c => c.skinType === skinType.toLowerCase());
  if (!curation) return null;

  const products: Partial<Record<RoutineStep, string[]>> = {};
  for (const [step, picks] of Object.entries(curation.picks)) {
    if (picks && picks.length > 0) {
      products[step as RoutineStep] = picks
        .sort((a, b) => a.rank - b.rank)
        .map(p => p.productName);
    }
  }

  return {
    id: `curated-${skinType.toLowerCase()}`,
    skinType: skinType.toLowerCase(),
    concerns,
    label: `Curated Routine for ${skinType} Skin`,
    products,
  };
}

/**
 * Resolve template product names against catalog (legacy compatibility)
 */
export function resolveTemplateProducts(
  template: RecommendationTemplate,
  catalog: { name: string; brand?: string }[],
): Partial<Record<RoutineStep, string[]>> {
  const resolved: Partial<Record<RoutineStep, string[]>> = {};

  for (const [step, names] of Object.entries(template.products)) {
    if (!names) continue;

    const matchedNames: string[] = [];
    for (const templateName of names) {
      const nameLower = templateName.toLowerCase();
      const match = catalog.find(p =>
        p.name &&
        (p.name.toLowerCase().includes(nameLower) ||
        nameLower.includes(p.name.toLowerCase()))
      );
      if (match) {
        matchedNames.push(match.name);
      }
    }
    if (matchedNames.length > 0) {
      resolved[step as RoutineStep] = matchedNames;
    }
  }

  return resolved;
}
