/**
 * Ingredient Search Service
 * 바코드/제품명 기반 전성분 검색 서비스
 *
 * 전략:
 * 1. Google Custom Search로 성분 정보 페이지 검색
 * 2. 검색 결과에서 성분 추출 시도
 * 3. Firebase에 저장하고 관리자 검토 대기
 */

import {
  getProductIngredients,
  saveProductIngredients,
  ProductIngredients,
} from './firebase/productIngredientService';

// 검색 결과
export interface IngredientSearchResult {
  ingredients: string;
  source: 'search' | 'manual' | 'known_database';
  sourceUrl?: string;
  confidence: 'high' | 'medium' | 'low';
}

// 신뢰할 수 있는 소스 도메인
const TRUSTED_SOURCES = [
  'hwahae.co.kr',      // 화해
  'glowpick.com',      // 글로우픽
  'oliveyoung.co.kr',  // 올리브영
  'incidecoder.com',   // INCI Decoder
  'cosdna.com',        // CosDNA
  'skincarisma.com',   // Skincarisma
];

/**
 * Google Custom Search로 성분 정보 검색
 */
async function searchIngredientsWithGoogle(
  productName: string,
  barcode?: string
): Promise<IngredientSearchResult[]> {
  const apiKey = process.env.GOOGLE_API_KEY;
  const cseId = process.env.NEXT_PUBLIC_GOOGLE_IMAGE_SEARCH_CSE_ID;

  if (!apiKey || !cseId) {
    console.warn('[Ingredients] Google API not configured');
    return [];
  }

  try {
    // 검색 쿼리 구성
    const queries = [
      `${productName} ingredients INCI`,
      `${productName} 전성분`,
      barcode ? `${barcode} cosmetic ingredients` : null,
    ].filter(Boolean);

    const results: IngredientSearchResult[] = [];

    for (const query of queries) {
      const url = new URL('https://www.googleapis.com/customsearch/v1');
      url.searchParams.set('key', apiKey);
      url.searchParams.set('cx', cseId);
      url.searchParams.set('q', query as string);
      url.searchParams.set('num', '5');

      const response = await fetch(url.toString());
      if (!response.ok) continue;

      const data = await response.json();
      if (!data.items) continue;

      for (const item of data.items) {
        const isTrusted = TRUSTED_SOURCES.some(s => item.link?.includes(s));

        // 스니펫에서 성분 패턴 찾기
        const snippet = item.snippet || '';
        const ingredientPattern = /(?:ingredients?|전성분|성분)[:\s]*([\w\s,\-()]+)/i;
        const match = snippet.match(ingredientPattern);

        if (match || isTrusted) {
          results.push({
            ingredients: match?.[1]?.trim() || '',
            source: 'search',
            sourceUrl: item.link,
            confidence: isTrusted ? 'medium' : 'low',
          });
        }
      }

      // Rate limit 방지
      await new Promise(resolve => setTimeout(resolve, 200));
    }

    return results;
  } catch (error) {
    console.error('[Ingredients] Search error:', error);
    return [];
  }
}

/**
 * 화장품 성분 데이터베이스에서 검색 (시뮬레이션)
 * 실제로는 API 연동 또는 자체 DB 구축 필요
 */
async function searchKnownIngredients(
  productName: string,
  brand?: string
): Promise<IngredientSearchResult | null> {
  // 유명 제품의 알려진 성분 (예시 데이터)
  const knownProducts: Record<string, string> = {
    'cosrx snail mucin': 'Snail Secretion Filtrate, Betaine, Butylene Glycol, 1,2-Hexanediol, Sodium Hyaluronate, Panthenol, Arginine, Allantoin, Ethyl Hexanediol, Sodium Polyacrylate, Carbomer, Phenoxyethanol',
    'innisfree green tea seed serum': 'Camellia Sinensis Leaf Extract, Water, Glycerin, Propanediol, Betaine, Niacinamide, 1,2-Hexanediol, Sodium Hyaluronate, Camellia Sinensis Seed Oil',
    'laneige water sleeping mask': 'Water, Butylene Glycol, Cyclopentasiloxane, Glycerin, Cyclohexasiloxane, Trehalose, Sodium Hyaluronate, Chenopodium Quinoa Seed Extract',
    'missha time revolution': 'Saccharomyces Ferment Filtrate, Niacinamide, Water, Glycerin, Bifida Ferment Lysate, Sodium Hyaluronate, Adenosine',
  };

  const searchKey = `${brand?.toLowerCase() || ''} ${productName.toLowerCase()}`.trim();

  for (const [key, ingredients] of Object.entries(knownProducts)) {
    if (searchKey.includes(key) || key.split(' ').every(word => searchKey.includes(word))) {
      return {
        ingredients,
        source: 'known_database',
        confidence: 'high',
      };
    }
  }

  return null;
}

/**
 * 제품의 전성분 정보 가져오기 (자동 검색 포함)
 * 1. Firebase에서 기존 데이터 확인
 * 2. 없으면 검색 시도
 * 3. 결과를 Firebase에 저장
 */
export async function getOrSearchIngredients(
  barcode: string,
  productName: string,
  brand?: string
): Promise<string> {
  // 1. 기존 데이터 확인
  const existing = await getProductIngredients(barcode);

  if (existing && existing.ingredients && existing.status !== 'rejected') {
    return existing.ingredients;
  }

  // 2. 알려진 제품 DB에서 검색
  const knownResult = await searchKnownIngredients(productName, brand);

  if (knownResult && knownResult.confidence === 'high') {
    await saveProductIngredients(barcode, {
      productName,
      ingredients: knownResult.ingredients,
      source: knownResult.source,
      status: 'pending',
      confidence: knownResult.confidence,
      searchAttempted: true,
    });

    return knownResult.ingredients;
  }

  // 3. Google 검색 시도
  const searchResults = await searchIngredientsWithGoogle(productName, barcode);

  if (searchResults.length > 0) {
    // 가장 신뢰도 높은 결과 선택
    const bestResult = searchResults.sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.confidence] - order[b.confidence];
    })[0];

    await saveProductIngredients(barcode, {
      productName,
      ingredients: bestResult.ingredients,
      source: bestResult.source,
      sourceUrl: bestResult.sourceUrl,
      status: 'pending',
      confidence: bestResult.confidence,
      searchAttempted: true,
      searchResults: searchResults.map(r => ({
        source: r.sourceUrl?.split('/')[2] || 'search',  // 도메인명 추출
        url: r.sourceUrl,
        confidence: r.confidence,
      })),
    });

    return bestResult.ingredients;
  }

  // 4. 검색 실패 - 빈 상태로 저장 (관리자가 수동 입력)
  await saveProductIngredients(barcode, {
    productName,
    ingredients: '',
    source: 'manual',
    status: 'pending',
    confidence: 'low',
    searchAttempted: true,
  });

  return '';
}

/**
 * 여러 제품의 성분 일괄 검색
 */
export async function bulkSearchIngredients(
  products: Array<{ barcode: string; productName: string; brand?: string }>
): Promise<Map<string, string>> {
  const results = new Map<string, string>();

  for (const product of products) {
    try {
      const ingredients = await getOrSearchIngredients(
        product.barcode,
        product.productName,
        product.brand
      );
      results.set(product.barcode, ingredients);

      // Rate limit 방지
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error(`[Ingredients] Failed for ${product.barcode}:`, error);
      results.set(product.barcode, '');
    }
  }

  return results;
}
