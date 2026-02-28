/**
 * Ingredient Analyzer
 * Infers suitableFor and keyIngredients from full ingredient lists
 * Used when product metadata is incomplete (e.g. Google Sheets imports)
 */

import {
  CONCERN_INGREDIENT_MAP,
  SKIN_TYPE_INGREDIENT_GUIDE,
} from '../config/ingredient-concern.map';

/**
 * Infer suitable skin types from ingredient list
 * Uses SKIN_TYPE_INGREDIENT_GUIDE to check recommended/avoid ingredients
 */
export function inferSuitableFor(ingredients: string[]): string[] {
  if (!ingredients || ingredients.length === 0) return ['All'];

  const ingredientsLower = ingredients.map(i => i.toLowerCase());
  const suitable: string[] = [];

  for (const guide of SKIN_TYPE_INGREDIENT_GUIDE) {
    const hasAvoid = guide.avoid.some(avoid =>
      ingredientsLower.some(ing => ing.includes(avoid.toLowerCase()))
    );

    if (hasAvoid) continue;

    const recommendedCount = guide.recommended.filter(rec =>
      ingredientsLower.some(ing => ing.includes(rec.toLowerCase()))
    ).length;

    // Include if no avoid ingredients AND has at least 1 recommended ingredient
    // OR if no avoid ingredients (neutral = suitable)
    if (recommendedCount > 0 || !hasAvoid) {
      suitable.push(capitalize(guide.skinType));
    }
  }

  return suitable.length > 0 ? suitable : ['All'];
}

/**
 * Extract key ingredients from full ingredient list
 * Matches against known beneficial ingredients from CONCERN_INGREDIENT_MAP
 */
export function extractKeyIngredients(ingredients: string[]): string[] {
  if (!ingredients || ingredients.length === 0) return [];

  const ingredientsLower = ingredients.map(i => i.toLowerCase());
  const knownIngredients = new Set<string>();

  // Collect all known beneficial ingredients from concern maps
  for (const mapping of CONCERN_INGREDIENT_MAP) {
    for (const best of mapping.bestIngredients) {
      const bestLower = best.toLowerCase();
      // Check if any product ingredient contains this known ingredient
      const found = ingredientsLower.some(ing =>
        ing.includes(bestLower) || bestLower.includes(ing)
      );
      if (found) {
        knownIngredients.add(best);
      }
    }
  }

  // Also check skin type recommended ingredients
  for (const guide of SKIN_TYPE_INGREDIENT_GUIDE) {
    for (const rec of guide.recommended) {
      const recLower = rec.toLowerCase();
      const found = ingredientsLower.some(ing =>
        ing.includes(recLower) || recLower.includes(ing)
      );
      if (found) {
        knownIngredients.add(rec);
      }
    }
  }

  // Return top 5 most relevant
  return Array.from(knownIngredients).slice(0, 5);
}

/**
 * Get effective suitableFor for a product
 * Uses existing data if available, falls back to inference
 */
export function getEffectiveSuitableFor(
  existingSuitableFor: string[] | undefined,
  ingredients: string[],
): string[] {
  // If product has specific skin type data (not just 'All'), use it
  if (
    existingSuitableFor &&
    existingSuitableFor.length > 0 &&
    !existingSuitableFor.every(s => s === 'All')
  ) {
    return existingSuitableFor;
  }

  return inferSuitableFor(ingredients);
}

/**
 * Get effective key ingredients for a product
 * Uses existing data if available, falls back to extraction
 */
export function getEffectiveKeyIngredients(
  existingKeyIngredients: string[] | undefined,
  ingredients: string[],
): string[] {
  if (existingKeyIngredients && existingKeyIngredients.length > 0) {
    return existingKeyIngredients;
  }

  return extractKeyIngredients(ingredients);
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
