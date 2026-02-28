/**
 * Gemini Function Calling tool definitions
 * 3 tools: update_consultation, search_products, recommend_products
 */

import { Type, FunctionDeclaration } from '@google/genai';

export const updateConsultationTool: FunctionDeclaration = {
  name: 'update_consultation',
  description: 'Update collected user skin information as they share it during conversation.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      skinType: {
        type: Type.STRING,
        description: 'User skin type',
      },
      concerns: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: 'Skin concerns (e.g. acne, aging, dryness, dark spots, redness)',
      },
      allergies: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: 'Ingredients user is allergic to',
      },
      preferenceType: {
        type: Type.STRING,
        description: 'single product or full routine recommendation',
      },
      currentProducts: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: 'Products user currently uses',
      },
      budgetMin: {
        type: Type.NUMBER,
        description: 'Minimum budget in USD when user specifies price range (e.g. "at least $20")',
      },
      budgetMax: {
        type: Type.NUMBER,
        description: 'Maximum budget in USD when user specifies price range (e.g. "under $30", "less than $50")',
      },
      baumannType: {
        type: Type.STRING,
        description: 'Baumann 16 skin type code (e.g., DSPT, OSPW, DRNW). Set when user completes Baumann quiz or mentions their Baumann type.',
      },
    },
  },
};

export const searchProductsTool: FunctionDeclaration = {
  name: 'search_products',
  description: 'Search K-Beauty product catalog. Call when you have enough info (skin type + concerns minimum) and user wants recommendations.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      queries: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: '2-5 English search queries focused on ingredients or product types (e.g. "niacinamide serum oily skin", "gentle foam cleanser sensitive")',
      },
    },
    required: ['queries'],
  },
};

export const recommendProductsTool: FunctionDeclaration = {
  name: 'recommend_products',
  description: 'Submit 3-5 product recommendations to display as cards in UI. Only call AFTER receiving search_products results. Use EXACT product names. MUST include at least 3 products.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      recommendations: {
        type: Type.ARRAY,
        description: 'Product recommendations (minimum 3, maximum 8). ALWAYS include at least 3 products from the search results.',
        items: {
          type: Type.OBJECT,
          properties: {
            productName: {
              type: Type.STRING,
              description: 'EXACT product name from search results',
            },
            routineStep: {
              type: Type.STRING,
              description: 'Skincare routine step: cleanse, tone, treat, moisturize, or protect',
            },
            keyIngredients: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2-3 key active ingredients',
            },
            feature: {
              type: Type.STRING,
              description: 'One-line feature in user language (max 30 chars)',
            },
            reason: {
              type: Type.STRING,
              description: 'Personalized recommendation reason in user language',
            },
            isPrimary: {
              type: Type.BOOLEAN,
              description: 'true if primary recommendation for this step',
            },
          },
          required: ['productName', 'routineStep', 'keyIngredients', 'reason', 'isPrimary'],
        },
      },
      routineTitle: {
        type: Type.STRING,
        description: 'Routine name in user language',
      },
      routineDescription: {
        type: Type.STRING,
        description: 'Routine description in user language',
      },
    },
    required: ['recommendations'],
  },
};

export function getToolDeclarations(): FunctionDeclaration[] {
  return [updateConsultationTool, searchProductsTool, recommendProductsTool];
}
