/**
 * 성분-피부고민 매핑 데이터
 * AI 추천의 일관성을 보장하기 위한 구조화된 매핑
 *
 * 용도:
 * 1. 시스템 프롬프트에 포함 → AI가 참조
 * 2. 추천 검증 시 고민-성분 일치 여부 확인
 */

// 피부 고민별 추천 성분
export interface ConcernIngredientMap {
  concern: string;
  bestIngredients: string[];
  avoidIngredients: string[];
  routineFocus: string;
}

export const CONCERN_INGREDIENT_MAP: ConcernIngredientMap[] = [
  {
    concern: 'acne',
    bestIngredients: [
      'Salicylic Acid (BHA)',
      'Niacinamide',
      'Tea Tree Oil',
      'Centella Asiatica',
      'Benzoyl Peroxide',
      'AHA (Glycolic Acid, Lactic Acid)',
      'Zinc',
      'Mugwort (Artemisia)',
    ],
    avoidIngredients: ['Heavy oils', 'Coconut Oil', 'Isopropyl Myristate', 'Lanolin'],
    routineFocus: 'Gentle cleansing + BHA treatment + lightweight hydration',
  },
  {
    concern: 'dryness',
    bestIngredients: [
      'Hyaluronic Acid',
      'Ceramides',
      'Squalane',
      'Shea Butter',
      'Glycerin',
      'Snail Mucin',
      'Panthenol (Vitamin B5)',
      'Beta-Glucan',
    ],
    avoidIngredients: ['Alcohol Denat', 'Strong AHA/BHA', 'Retinol (high concentration)'],
    routineFocus: 'Hydrating layers + Occlusive seal + Gentle cleansing',
  },
  {
    concern: 'aging',
    bestIngredients: [
      'Retinol / Retinaldehyde',
      'Peptides',
      'Vitamin C (Ascorbic Acid)',
      'Niacinamide',
      'Adenosine',
      'Ginseng Extract',
      'Collagen',
      'EGF (Epidermal Growth Factor)',
    ],
    avoidIngredients: ['Fragrance (high sensitivity risk)', 'Alcohol Denat'],
    routineFocus: 'Antioxidant protection + Cell renewal + Sun protection (SPF 50+)',
  },
  {
    concern: 'dark spots',
    bestIngredients: [
      'Vitamin C (Ascorbic Acid, MAP)',
      'Niacinamide',
      'Arbutin (Alpha-Arbutin)',
      'Tranexamic Acid',
      'Licorice Root Extract',
      'Kojic Acid',
      'AHA (Glycolic Acid)',
      'Rice Extract',
    ],
    avoidIngredients: ['Photosensitizing ingredients without SPF'],
    routineFocus: 'Brightening serums + AHA exfoliation + Daily SPF',
  },
  {
    concern: 'redness',
    bestIngredients: [
      'Centella Asiatica (Cica)',
      'Madecassoside',
      'Green Tea Extract',
      'Aloe Vera',
      'Panthenol',
      'Allantoin',
      'Bisabolol',
      'Mugwort (Artemisia)',
    ],
    avoidIngredients: ['Alcohol', 'Fragrance', 'Essential Oils', 'Strong AHA'],
    routineFocus: 'Soothing + Barrier repair + Minimal ingredients',
  },
  {
    concern: 'sensitivity',
    bestIngredients: [
      'Centella Asiatica',
      'Ceramides',
      'Panthenol',
      'Madecassoside',
      'Aloe Vera',
      'Beta-Glucan',
      'Allantoin',
      'Oat Extract',
    ],
    avoidIngredients: ['Fragrance', 'Essential Oils', 'Alcohol', 'Strong Acids', 'Retinol'],
    routineFocus: 'Gentle formulas + Barrier strengthening + Fragrance-free products',
  },
  {
    concern: 'pores',
    bestIngredients: [
      'Niacinamide',
      'BHA (Salicylic Acid)',
      'Clay (Kaolin)',
      'Green Tea',
      'Witch Hazel',
      'AHA',
      'Retinol',
      'Zinc PCA',
    ],
    avoidIngredients: ['Heavy silicones', 'Coconut Oil', 'Heavy creams'],
    routineFocus: 'Oil cleansing + BHA exfoliation + Lightweight moisturizer',
  },
  {
    concern: 'dullness',
    bestIngredients: [
      'Vitamin C',
      'AHA (Glycolic Acid, Lactic Acid)',
      'Niacinamide',
      'Rice Extract',
      'Propolis',
      'Turmeric',
      'Licorice Root',
      'Fermented Extracts',
    ],
    avoidIngredients: [],
    routineFocus: 'Chemical exfoliation + Vitamin C serum + Hydration',
  },
  {
    concern: 'oiliness',
    bestIngredients: [
      'Niacinamide',
      'Green Tea',
      'BHA (Salicylic Acid)',
      'Zinc PCA',
      'Clay',
      'Witch Hazel',
      'Centella Asiatica',
      'Hyaluronic Acid (lightweight hydration)',
    ],
    avoidIngredients: ['Heavy oils', 'Rich creams', 'Coconut Oil', 'Mineral Oil'],
    routineFocus: 'Gel-type products + Mattifying + Oil control without over-drying',
  },
  {
    concern: 'wrinkles',
    bestIngredients: [
      'Retinol',
      'Peptides (Matrixyl, Argireline)',
      'Adenosine',
      'Vitamin C',
      'Hyaluronic Acid',
      'Collagen',
      'Ginseng',
      'Bakuchiol (retinol alternative)',
    ],
    avoidIngredients: [],
    routineFocus: 'Retinol treatment + Peptide cream + SPF protection',
  },
  {
    concern: 'hyperpigmentation',
    bestIngredients: [
      'Vitamin C',
      'Alpha-Arbutin',
      'Tranexamic Acid',
      'Niacinamide',
      'AHA',
      'Licorice Root Extract',
      'Kojic Acid',
      'Azelaic Acid',
    ],
    avoidIngredients: [],
    routineFocus: 'Brightening serums + Regular exfoliation + Strict SPF',
  },
];

// 피부타입별 추천/회피 성분
export interface SkinTypeIngredientGuide {
  skinType: string;
  recommended: string[];
  avoid: string[];
  texturePreference: string;
}

export const SKIN_TYPE_INGREDIENT_GUIDE: SkinTypeIngredientGuide[] = [
  {
    skinType: 'oily',
    recommended: ['Niacinamide', 'BHA', 'Green Tea', 'Hyaluronic Acid', 'Zinc PCA'],
    avoid: ['Heavy oils', 'Rich creams', 'Coconut Oil', 'Mineral Oil'],
    texturePreference: 'Gel, gel-cream, water-based, lightweight',
  },
  {
    skinType: 'dry',
    recommended: ['Ceramides', 'Hyaluronic Acid', 'Squalane', 'Shea Butter', 'Snail Mucin'],
    avoid: ['Alcohol Denat', 'Strong acids (overuse)', 'Mattifying ingredients'],
    texturePreference: 'Rich cream, balm, oil-based, emulsion',
  },
  {
    skinType: 'combination',
    recommended: ['Niacinamide', 'Hyaluronic Acid', 'Centella', 'Green Tea', 'Lightweight ceramides'],
    avoid: ['Very heavy creams (T-zone)', 'Harsh stripping cleansers'],
    texturePreference: 'Lightweight cream, gel-cream, lotion',
  },
  {
    skinType: 'sensitive',
    recommended: ['Centella Asiatica', 'Ceramides', 'Panthenol', 'Aloe', 'Madecassoside'],
    avoid: ['Fragrance', 'Essential Oils', 'Alcohol', 'Strong Acids', 'Retinol (start low)'],
    texturePreference: 'Fragrance-free, minimal ingredients, gentle formulas',
  },
  {
    skinType: 'normal',
    recommended: ['Hyaluronic Acid', 'Niacinamide', 'Vitamin C', 'Peptides', 'Centella'],
    avoid: [],
    texturePreference: 'Any texture - focus on concerns',
  },
];

/**
 * 프롬프트용 성분-고민 매핑 텍스트 생성
 */
export function formatConcernMapForPrompt(): string {
  // Compact format: one line per concern to minimize tokens
  const lines: string[] = ['INGREDIENT REFERENCE:'];

  for (const item of CONCERN_INGREDIENT_MAP) {
    const avoid = item.avoidIngredients.length > 0 ? ` | Avoid: ${item.avoidIngredients.slice(0, 3).join(', ')}` : '';
    lines.push(`${item.concern}: ${item.bestIngredients.slice(0, 5).join(', ')}${avoid}`);
  }

  lines.push('SKIN TYPES:');
  for (const guide of SKIN_TYPE_INGREDIENT_GUIDE) {
    lines.push(`${guide.skinType}: ${guide.recommended.slice(0, 4).join(', ')} (${guide.texturePreference.split(',')[0]})`);
  }

  return lines.join('\n');
}
