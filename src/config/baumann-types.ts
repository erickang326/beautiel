/**
 * Baumann 16 Skin Type Metadata
 * Based on Dr. Leslie Baumann's Skin Type Solutions research
 *
 * Each type includes: description, primary concerns, routine focus,
 * recommended ingredients, and ingredients to avoid.
 *
 * References:
 * - https://skintypesolutions.com/blogs/skincare/16-baumann-skin-types
 * - https://baumannskintypes.com/
 * - Baumann, L. "The Skin Type Solution" (2006)
 */

import type { BaumannSkinType, BaumannAxes } from '@/types/baumann';
import { parseBaumannType } from '@/types/baumann';

// ============================================
// Type metadata interface
// ============================================

export interface BaumannTypeInfo {
  code: BaumannSkinType;
  axes: BaumannAxes;
  label: string;
  description: string;
  primaryConcerns: string[];
  routineFocus: string;
  keyIngredients: string[];
  avoidIngredients: string[];
  texturePreference: string;
  spfNote: string;
}

// ============================================
// 16 Baumann Skin Types
// ============================================

export const BAUMANN_TYPE_INFO: Record<BaumannSkinType, BaumannTypeInfo> = {
  // ============================================
  // DRY + SENSITIVE (DS**)
  // ============================================
  DSPT: {
    code: 'DSPT',
    axes: parseBaumannType('DSPT'),
    label: 'Dry, Sensitive, Pigmented, Tight',
    description: 'Dry skin prone to irritation and uneven tone, but with youthful firmness. Focus on gentle hydration and brightening without irritation.',
    primaryConcerns: ['Dryness', 'Sensitivity', 'Dark Spots'],
    routineFocus: 'Barrier repair + gentle brightening + anti-inflammatory hydration',
    keyIngredients: ['Ceramides', 'Niacinamide', 'Arbutin', 'Centella Asiatica', 'Licorice Root', 'Tranexamic Acid', 'Hyaluronic Acid', 'Panthenol'],
    avoidIngredients: ['Fragrance', 'Alcohol Denat', 'Strong AHA/BHA', 'Hydroquinone (irritating)'],
    texturePreference: 'Cream, balm, milk cleanser — fragrance-free, gentle formulas',
    spfNote: 'SPF 30+ daily, mineral preferred for sensitive skin',
  },
  DSPW: {
    code: 'DSPW',
    axes: parseBaumannType('DSPW'),
    label: 'Dry, Sensitive, Pigmented, Wrinkle-prone',
    description: 'The most challenging skin type — all four barriers to skin health are present. Needs gentle multi-target approach.',
    primaryConcerns: ['Dryness', 'Sensitivity', 'Dark Spots', 'Aging'],
    routineFocus: 'Barrier repair + low-strength retinoid + gentle brightening + anti-inflammatory',
    keyIngredients: ['Ceramides', 'Bakuchiol', 'Niacinamide', 'Vitamin C (low %)', 'Licorice Root', 'Panthenol', 'Peptides', 'Hyaluronic Acid'],
    avoidIngredients: ['Fragrance', 'Alcohol Denat', 'High-strength Retinol', 'Strong Acids', 'Benzoyl Peroxide'],
    texturePreference: 'Rich cream, oil cleanser, gentle essence — fragrance-free',
    spfNote: 'SPF 50+ daily, mineral preferred, reapply every 2h outdoors',
  },
  DSNT: {
    code: 'DSNT',
    axes: parseBaumannType('DSNT'),
    label: 'Dry, Sensitive, Non-pigmented, Tight',
    description: 'Dry and easily irritated but with even tone and good firmness. Focus primarily on hydration and barrier repair.',
    primaryConcerns: ['Dryness', 'Sensitivity'],
    routineFocus: 'Intensive barrier repair + omega fatty acids + anti-inflammatory',
    keyIngredients: ['Ceramides', 'Squalane', 'Centella Asiatica', 'Panthenol', 'Madecassoside', 'Hyaluronic Acid', 'Shea Butter', 'Aloe Vera'],
    avoidIngredients: ['Fragrance', 'Essential Oils', 'Alcohol', 'Strong Acids', 'Retinol (start very low)'],
    texturePreference: 'Rich cream, balm, milk/oil cleanser — minimal ingredients',
    spfNote: 'SPF 30+ daily, physical/mineral formula for sensitive skin',
  },
  DSNW: {
    code: 'DSNW',
    axes: parseBaumannType('DSNW'),
    label: 'Dry, Sensitive, Non-pigmented, Wrinkle-prone',
    description: 'Dry, sensitive skin with wrinkle tendency but even tone. Barrier repair is critical before any anti-aging actives.',
    primaryConcerns: ['Dryness', 'Sensitivity', 'Aging'],
    routineFocus: 'Barrier repair moisturizer + gentle retinoid (bakuchiol) + antioxidants',
    keyIngredients: ['Ceramides', 'Bakuchiol', 'Peptides', 'Adenosine', 'Panthenol', 'Hyaluronic Acid', 'Vitamin E', 'Centella Asiatica'],
    avoidIngredients: ['Fragrance', 'Alcohol', 'High-strength Retinol', 'AHA at high %', 'Essential Oils'],
    texturePreference: 'Rich barrier cream, gentle essence, oil-based cleanser',
    spfNote: 'SPF 30+ daily, anti-aging SPF with antioxidants preferred',
  },

  // ============================================
  // DRY + RESISTANT (DR**)
  // ============================================
  DRPT: {
    code: 'DRPT',
    axes: parseBaumannType('DRPT'),
    label: 'Dry, Resistant, Pigmented, Tight',
    description: 'Dry skin that tolerates actives well, with pigmentation concerns but good firmness. Can use higher-strength brightening agents.',
    primaryConcerns: ['Dryness', 'Dark Spots'],
    routineFocus: 'Hydration + high-potency brightening + SPF protection',
    keyIngredients: ['Vitamin C', 'Alpha-Arbutin', 'Tranexamic Acid', 'AHA (Glycolic)', 'Niacinamide', 'Hyaluronic Acid', 'Ceramides', 'Kojic Acid'],
    avoidIngredients: ['Alcohol Denat (drying)', 'Mattifying agents'],
    texturePreference: 'Cream cleanser, hydrating serum, rich moisturizer',
    spfNote: 'SPF 50+ critical to prevent further pigmentation',
  },
  DRPW: {
    code: 'DRPW',
    axes: parseBaumannType('DRPW'),
    label: 'Dry, Resistant, Pigmented, Wrinkle-prone',
    description: 'Dry skin prone to pigmentation and aging, but resistant enough for strong actives. A multi-target powerhouse routine is possible.',
    primaryConcerns: ['Dryness', 'Dark Spots', 'Aging'],
    routineFocus: 'Retinoid + brightening + hydration + daily SPF',
    keyIngredients: ['Retinol', 'Vitamin C', 'AHA (Glycolic/Lactic)', 'Niacinamide', 'Peptides', 'Hyaluronic Acid', 'Ceramides', 'Tranexamic Acid'],
    avoidIngredients: ['Alcohol Denat', 'Harsh sulfate cleansers'],
    texturePreference: 'Rich cream, hydrating toner, oil cleanser for PM',
    spfNote: 'SPF 50+ mandatory — anti-aging + anti-pigmentation',
  },
  DRNT: {
    code: 'DRNT',
    axes: parseBaumannType('DRNT'),
    label: 'Dry, Resistant, Non-pigmented, Tight',
    description: 'The easiest dry skin type — even tone, good firmness, tolerates actives. Focus on hydration and maintenance.',
    primaryConcerns: ['Dryness'],
    routineFocus: 'Hydration + antioxidant prevention + SPF',
    keyIngredients: ['Hyaluronic Acid', 'Ceramides', 'Squalane', 'Niacinamide', 'Vitamin C', 'Glycerin', 'Shea Butter'],
    avoidIngredients: ['Alcohol Denat', 'Harsh sulfate cleansers'],
    texturePreference: 'Cream, lotion, gentle hydrating cleanser',
    spfNote: 'SPF 15+ daily for prevention',
  },
  DRNW: {
    code: 'DRNW',
    axes: parseBaumannType('DRNW'),
    label: 'Dry, Resistant, Non-pigmented, Wrinkle-prone',
    description: 'Dry skin with wrinkle tendency but even tone and good tolerance. Strong retinoids and anti-aging actives are well-tolerated.',
    primaryConcerns: ['Dryness', 'Aging'],
    routineFocus: 'Anti-aging retinoid + deep hydration + antioxidants',
    keyIngredients: ['Retinol', 'Peptides', 'Adenosine', 'Hyaluronic Acid', 'Ceramides', 'Vitamin C', 'Coenzyme Q10', 'Squalane'],
    avoidIngredients: ['Alcohol Denat', 'Mattifying agents'],
    texturePreference: 'Rich anti-aging cream, hydrating serum, gentle cleanser',
    spfNote: 'SPF 30+ daily with antioxidant benefits',
  },

  // ============================================
  // OILY + SENSITIVE (OS**)
  // ============================================
  OSPT: {
    code: 'OSPT',
    axes: parseBaumannType('OSPT'),
    label: 'Oily, Sensitive, Pigmented, Tight',
    description: 'Oily, reactive skin with pigmentation issues but good firmness. Sebum provides some antioxidant protection.',
    primaryConcerns: ['Acne', 'Sensitivity', 'Dark Spots'],
    routineFocus: 'Gentle oil control + soothing brightening + non-irritating',
    keyIngredients: ['Niacinamide', 'Centella Asiatica', 'Alpha-Arbutin', 'Tranexamic Acid', 'Green Tea', 'Azelaic Acid', 'Hyaluronic Acid', 'Aloe Vera'],
    avoidIngredients: ['Fragrance', 'Heavy oils', 'Coconut Oil', 'High-strength AHA', 'Alcohol Denat'],
    texturePreference: 'Gel, lightweight serum, foam/gel cleanser — fragrance-free',
    spfNote: 'SPF 30+ non-comedogenic, mineral for sensitive skin',
  },
  OSPW: {
    code: 'OSPW',
    axes: parseBaumannType('OSPW'),
    label: 'Oily, Sensitive, Pigmented, Wrinkle-prone',
    description: 'Complex oily type with sensitivity, pigmentation, and aging concerns. Needs consistent daily routine with gentle actives.',
    primaryConcerns: ['Acne', 'Sensitivity', 'Dark Spots', 'Aging'],
    routineFocus: 'Consistent gentle routine: soothing + brightening + mild anti-aging',
    keyIngredients: ['Niacinamide', 'Bakuchiol', 'Centella Asiatica', 'Tranexamic Acid', 'Peptides', 'Green Tea', 'Azelaic Acid', 'Hyaluronic Acid'],
    avoidIngredients: ['Fragrance', 'Heavy oils', 'High-strength Retinol', 'Strong Acids', 'Alcohol'],
    texturePreference: 'Gel-cream, lightweight serum, gentle foam cleanser',
    spfNote: 'SPF 50+ non-comedogenic, PA++++ for anti-aging',
  },
  OSNT: {
    code: 'OSNT',
    axes: parseBaumannType('OSNT'),
    label: 'Oily, Sensitive, Non-pigmented, Tight',
    description: 'Oily and acne-prone with sensitivity, but even-toned and firm. The classic acne-sensitive type.',
    primaryConcerns: ['Acne', 'Sensitivity', 'Pores'],
    routineFocus: 'Gentle acne care + soothing + lightweight hydration',
    keyIngredients: ['Niacinamide', 'Centella Asiatica', 'Tea Tree Oil (low %)', 'BHA (Salicylic Acid low %)', 'Green Tea', 'Madecassoside', 'Zinc PCA', 'Hyaluronic Acid'],
    avoidIngredients: ['Fragrance', 'Heavy oils', 'Coconut Oil', 'Alcohol Denat', 'Harsh Sulfates'],
    texturePreference: 'Gel, gel-cream, lightweight lotion — fragrance-free',
    spfNote: 'SPF 30+ lightweight, non-comedogenic',
  },
  OSNW: {
    code: 'OSNW',
    axes: parseBaumannType('OSNW'),
    label: 'Oily, Sensitive, Non-pigmented, Wrinkle-prone',
    description: 'Oily, sensitive skin prone to wrinkles with even tone. Rosacea risk is higher. Anti-aging must be gentle.',
    primaryConcerns: ['Sensitivity', 'Aging', 'Redness', 'Pores'],
    routineFocus: 'Soothing anti-aging + rosacea prevention + gentle retinoid',
    keyIngredients: ['Centella Asiatica', 'Bakuchiol', 'Niacinamide', 'Peptides', 'Adenosine', 'Green Tea', 'Aloe Vera', 'Hyaluronic Acid'],
    avoidIngredients: ['Fragrance', 'Essential Oils', 'High-strength Retinol', 'Alcohol', 'Spicy/hot ingredients'],
    texturePreference: 'Gel-cream, lightweight serum, gentle gel cleanser',
    spfNote: 'SPF 30+ mineral/hybrid, anti-redness formula preferred',
  },

  // ============================================
  // OILY + RESISTANT (OR**)
  // ============================================
  ORPT: {
    code: 'ORPT',
    axes: parseBaumannType('ORPT'),
    label: 'Oily, Resistant, Pigmented, Tight',
    description: 'Resilient oily skin with pigmentation but good firmness. Can tolerate high-potency brightening actives.',
    primaryConcerns: ['Pores', 'Dark Spots', 'Acne'],
    routineFocus: 'Strong brightening actives + oil control + exfoliation',
    keyIngredients: ['Vitamin C (high %)', 'AHA (Glycolic)', 'BHA (Salicylic)', 'Niacinamide', 'Tranexamic Acid', 'Kojic Acid', 'Alpha-Arbutin', 'Retinol'],
    avoidIngredients: ['Heavy oils', 'Rich creams', 'Coconut Oil', 'Mineral Oil'],
    texturePreference: 'Gel, gel-cream, foaming cleanser, lightweight serum',
    spfNote: 'SPF 50+ non-comedogenic, critical for pigmentation prevention',
  },
  ORPW: {
    code: 'ORPW',
    axes: parseBaumannType('ORPW'),
    label: 'Oily, Resistant, Pigmented, Wrinkle-prone',
    description: 'Oily and resistant but prone to pigmentation and aging. Can handle the most potent anti-aging and brightening treatments.',
    primaryConcerns: ['Pores', 'Dark Spots', 'Aging'],
    routineFocus: 'Retinoid + high-potency brightening + exfoliation + SPF',
    keyIngredients: ['Retinol', 'Vitamin C (high %)', 'AHA/BHA', 'Niacinamide', 'Tranexamic Acid', 'Peptides', 'Resveratrol', 'Kojic Acid'],
    avoidIngredients: ['Heavy oils', 'Rich creams', 'Waxes', 'Butters'],
    texturePreference: 'Gel, lightweight serum, foaming cleanser',
    spfNote: 'SPF 50+ non-comedogenic, PA++++ mandatory',
  },
  ORNT: {
    code: 'ORNT',
    axes: parseBaumannType('ORNT'),
    label: 'Oily, Resistant, Non-pigmented, Tight',
    description: 'The ideal skin type — resilient, even-toned, firm, with protective sebum. Minimal routine needed, focus on prevention.',
    primaryConcerns: ['Pores'],
    routineFocus: 'Minimal maintenance: cleanse + hydrate + protect',
    keyIngredients: ['Niacinamide', 'Hyaluronic Acid', 'Vitamin C', 'Green Tea', 'BHA (light)', 'Antioxidants'],
    avoidIngredients: ['Heavy creams', 'Rich oils', 'Over-moisturizing'],
    texturePreference: 'Gel, lightweight lotion, foam cleanser',
    spfNote: 'SPF 15-30+ for prevention',
  },
  ORNW: {
    code: 'ORNW',
    axes: parseBaumannType('ORNW'),
    label: 'Oily, Resistant, Non-pigmented, Wrinkle-prone',
    description: 'Oily, resilient skin with wrinkle tendency but even tone. Strong retinoids and hydroxy acids are well-suited.',
    primaryConcerns: ['Pores', 'Aging'],
    routineFocus: 'Retinoid + antioxidants + lightweight anti-aging + oil control',
    keyIngredients: ['Retinol', 'Peptides', 'Vitamin C', 'Niacinamide', 'AHA/BHA', 'Adenosine', 'Coenzyme Q10', 'Green Tea'],
    avoidIngredients: ['Heavy creams', 'Rich oils', 'Waxes'],
    texturePreference: 'Gel-cream, lightweight serum, foaming cleanser',
    spfNote: 'SPF 30+ non-comedogenic, anti-aging benefits preferred',
  },
};

// ============================================
// Utility functions
// ============================================

/** Get type info by code */
export function getBaumannTypeInfo(code: BaumannSkinType): BaumannTypeInfo {
  return BAUMANN_TYPE_INFO[code];
}

/** Derive skin concerns from Baumann axes */
export function deriveConcernsFromAxes(axes: BaumannAxes): string[] {
  const concerns: string[] = [];

  if (axes.hydration === 'D') concerns.push('Dryness');
  if (axes.hydration === 'O') concerns.push('Pores', 'Acne');
  if (axes.sensitivity === 'S') concerns.push('Redness', 'Sensitivity');
  if (axes.pigmentation === 'P') concerns.push('Dark Spots', 'Dullness');
  if (axes.wrinkle === 'W') concerns.push('Aging', 'Wrinkles');

  return concerns;
}

/** Get difficulty level (how many barriers to skin health) */
export function getSkinBarrierCount(axes: BaumannAxes): number {
  let count = 0;
  if (axes.hydration === 'D') count++;     // Dehydration barrier
  if (axes.sensitivity === 'S') count++;   // Inflammation barrier
  if (axes.pigmentation === 'P') count++;  // Pigmentation barrier
  if (axes.wrinkle === 'W') count++;       // Aging barrier
  return count;
}

/** Get care difficulty label */
export function getCareDifficulty(axes: BaumannAxes): 'Easy' | 'Moderate' | 'Challenging' | 'Complex' {
  const barriers = getSkinBarrierCount(axes);
  if (barriers === 0) return 'Easy';
  if (barriers === 1) return 'Moderate';
  if (barriers <= 2) return 'Challenging';
  return 'Complex';
}
