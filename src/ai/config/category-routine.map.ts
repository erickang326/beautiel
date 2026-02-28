/**
 * ProductCategory → RoutineStep mapping
 * Maps product categories to K-Beauty 5-step routine
 */

import { ProductCategory } from '@/types/product';
import { RoutineStep } from '@/ai/types/consultation.types';

const CATEGORY_TO_ROUTINE: Partial<Record<ProductCategory, RoutineStep>> = {
  // Cleanse
  Cleanser: 'cleanse',
  Peeling: 'cleanse',

  // Tone
  Toner: 'tone',
  Mist: 'tone',

  // Treat
  Serum: 'treat',
  Ampoule: 'treat',
  Essence: 'treat',
  'Eye Care': 'treat',
  Mask: 'treat',

  // Moisturize
  Emulsion: 'moisturize',
  Moisturizer: 'moisturize',
  Cream: 'moisturize',
  'Lip Care': 'moisturize',

  // Protect
  Sunscreen: 'protect',
  Primer: 'protect',
};

/**
 * Get routine step for a product category
 * Returns null for non-skincare categories (hair, body, makeup, etc.)
 */
export function getRoutineStep(category: string): RoutineStep | null {
  return CATEGORY_TO_ROUTINE[category as ProductCategory] ?? null;
}

/**
 * Check if a category is part of the skincare routine
 */
export function isSkincareCategory(category: string): boolean {
  return getRoutineStep(category) !== null;
}

/**
 * All routine steps in order
 */
export const ROUTINE_STEPS_ORDERED: RoutineStep[] = [
  'cleanse', 'tone', 'treat', 'moisturize', 'protect',
];
