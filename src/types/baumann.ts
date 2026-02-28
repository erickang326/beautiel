/**
 * Baumann Skin Type System
 * Based on Dr. Leslie Baumann's 16 Skin Type Classification
 *
 * 4 binary axes combine to produce 16 distinct skin types:
 * - Hydration: D (Dry) vs O (Oily)
 * - Sensitivity: S (Sensitive) vs R (Resistant)
 * - Pigmentation: P (Pigmented) vs N (Non-pigmented)
 * - Wrinkle: W (Wrinkle-prone) vs T (Tight)
 */

import type { SkinType } from './product';

// ============================================
// Axis value types
// ============================================

export type BaumannHydration = 'D' | 'O';
export type BaumannSensitivity = 'S' | 'R';
export type BaumannPigmentation = 'P' | 'N';
export type BaumannWrinkle = 'W' | 'T';

// ============================================
// Axes interface (decomposed 4-axis profile)
// ============================================

export interface BaumannAxes {
  hydration: BaumannHydration;
  sensitivity: BaumannSensitivity;
  pigmentation: BaumannPigmentation;
  wrinkle: BaumannWrinkle;
}

// ============================================
// 16 Baumann Skin Types (4-letter codes)
// ============================================

export type BaumannSkinType =
  // Dry + Sensitive
  | 'DSPT' | 'DSPW' | 'DSNT' | 'DSNW'
  // Dry + Resistant
  | 'DRPT' | 'DRPW' | 'DRNT' | 'DRNW'
  // Oily + Sensitive
  | 'OSPT' | 'OSPW' | 'OSNT' | 'OSNW'
  // Oily + Resistant
  | 'ORPT' | 'ORPW' | 'ORNT' | 'ORNW';

export const ALL_BAUMANN_TYPES: BaumannSkinType[] = [
  'DSPT', 'DSPW', 'DSNT', 'DSNW',
  'DRPT', 'DRPW', 'DRNT', 'DRNW',
  'OSPT', 'OSPW', 'OSNT', 'OSNW',
  'ORPT', 'ORPW', 'ORNT', 'ORNW',
];

// ============================================
// Type validation
// ============================================

const VALID_BAUMANN_REGEX = /^[DO][SR][PN][WT]$/;

export function isBaumannSkinType(value: string): value is BaumannSkinType {
  return VALID_BAUMANN_REGEX.test(value);
}

// ============================================
// Conversion utilities
// ============================================

/** Build 4-letter code from axes */
export function toBaumannType(axes: BaumannAxes): BaumannSkinType {
  return `${axes.hydration}${axes.sensitivity}${axes.pigmentation}${axes.wrinkle}` as BaumannSkinType;
}

/** Parse 4-letter code into axes */
export function parseBaumannType(code: BaumannSkinType): BaumannAxes {
  return {
    hydration: code[0] as BaumannHydration,
    sensitivity: code[1] as BaumannSensitivity,
    pigmentation: code[2] as BaumannPigmentation,
    wrinkle: code[3] as BaumannWrinkle,
  };
}

/** Convert Baumann type to legacy 5-type (backward compatibility) */
export function toLegacySkinType(axes: BaumannAxes): SkinType {
  // Sensitivity takes priority (sensitive skin needs special care)
  if (axes.sensitivity === 'S') return 'Sensitive';
  if (axes.hydration === 'D') return 'Dry';
  if (axes.hydration === 'O') return 'Oily';
  return 'Normal';
}

/** Convert legacy skin type to approximate Baumann type */
export function fromLegacySkinType(legacy: SkinType): BaumannSkinType | null {
  const mapping: Partial<Record<SkinType, BaumannSkinType>> = {
    'Dry': 'DRNT',        // Dry, Resistant (default), Non-pigmented, Tight
    'Oily': 'ORNT',       // Oily, Resistant (default), Non-pigmented, Tight
    'Sensitive': 'DSNT',   // Dry (default), Sensitive, Non-pigmented, Tight
    'Combination': 'ORNT', // Approximate as Oily-Resistant
    'Normal': 'ORNT',      // Approximate as Oily-Resistant (healthiest default)
  };
  return mapping[legacy] ?? null;
}

// ============================================
// Axis-level product compatibility
// ============================================

/**
 * Product compatibility score per axis (-1 to 1)
 *
 * Score interpretation:
 * -1.0 = strongly suits the "first" option (D, S, P, W)
 * +1.0 = strongly suits the "second" option (O, R, N, T)
 *  0.0 = neutral / suits both
 *
 * Examples:
 * - Heavy cream with ceramides: hydration = -0.8 (suits Dry)
 * - BHA gel cleanser: hydration = +0.7 (suits Oily)
 * - Centella serum: sensitivity = -0.6 (suits Sensitive)
 * - Vitamin C serum: pigmentation = -0.7 (suits Pigmented)
 * - Retinol treatment: wrinkle = -0.8 (suits Wrinkle-prone)
 */
export interface AxisCompatibility {
  hydration: number;
  sensitivity: number;
  pigmentation: number;
  wrinkle: number;
}

/**
 * Calculate how well a product matches a Baumann type (0 to 1)
 *
 * For each axis, we check if the product's compatibility aligns
 * with the user's axis direction.
 */
export function scoreBaumannMatch(
  axes: BaumannAxes,
  compat: AxisCompatibility,
  weights = { hydration: 0.35, sensitivity: 0.30, pigmentation: 0.15, wrinkle: 0.20 },
): number {
  // User's axis direction: -1 for first option, +1 for second option
  const userDir = {
    hydration: axes.hydration === 'D' ? -1 : 1,
    sensitivity: axes.sensitivity === 'S' ? -1 : 1,
    pigmentation: axes.pigmentation === 'P' ? -1 : 1,
    wrinkle: axes.wrinkle === 'W' ? -1 : 1,
  };

  let score = 0;
  for (const axis of ['hydration', 'sensitivity', 'pigmentation', 'wrinkle'] as const) {
    // axisMatch: how well product aligns with user direction (0 to 1)
    const match = (userDir[axis] * compat[axis] + 1) / 2;
    score += weights[axis] * match;
  }

  return Math.max(0, Math.min(1, score));
}

// ============================================
// Quiz answer types
// ============================================

export interface BaumannQuizAnswers {
  hydration: number[];
  sensitivity: number[];
  pigmentation: number[];
  wrinkle: number[];
}

// ============================================
// Display helpers
// ============================================

export const AXIS_LABELS = {
  hydration: { D: 'Dry', O: 'Oily' },
  sensitivity: { S: 'Sensitive', R: 'Resistant' },
  pigmentation: { P: 'Pigmented', N: 'Non-pigmented' },
  wrinkle: { W: 'Wrinkle-prone', T: 'Tight' },
} as const;

export const AXIS_LABELS_KO = {
  hydration: { D: '건성', O: '지성' },
  sensitivity: { S: '민감성', R: '저항성' },
  pigmentation: { P: '색소침착', N: '균일톤' },
  wrinkle: { W: '주름성', T: '탄력성' },
} as const;

/** Get human-readable label for a Baumann type */
export function getBaumannLabel(code: BaumannSkinType): string {
  const axes = parseBaumannType(code);
  return [
    AXIS_LABELS.hydration[axes.hydration],
    AXIS_LABELS.sensitivity[axes.sensitivity],
    AXIS_LABELS.pigmentation[axes.pigmentation],
    AXIS_LABELS.wrinkle[axes.wrinkle],
  ].join(', ');
}

/** Get short Korean label */
export function getBaumannLabelKo(code: BaumannSkinType): string {
  const axes = parseBaumannType(code);
  return [
    AXIS_LABELS_KO.hydration[axes.hydration],
    AXIS_LABELS_KO.sensitivity[axes.sensitivity],
    AXIS_LABELS_KO.pigmentation[axes.pigmentation],
    AXIS_LABELS_KO.wrinkle[axes.wrinkle],
  ].join(' · ');
}
