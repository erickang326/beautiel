/**
 * Judge 에이전트
 * AI 추천 응답의 품질을 로컬 검증 (API 호출 없음)
 */

import { Product } from '@/types/product';
import { AgentResponse, ConsultationState } from '@/types/consultation';
import { JudgeVerdict, ValidationCriteria } from './types';

/**
 * 제품 이름으로 제품 찾기 (개선된 매칭)
 * - 정확한 매칭 우선
 * - brand+name 매칭
 * - 부분 매칭은 충분히 구체적인 이름에만 적용
 */
function findProductByName(productName: string, products: Product[]): Product | undefined {
  if (!productName || typeof productName !== 'string' || productName.trim().length < 3) return undefined;
  const lowerName = productName.toLowerCase().trim();

  // 1) 정확한 이름 매칭
  const exactMatch = products.find(p =>
    p?.name && p.name.toLowerCase().trim() === lowerName
  );
  if (exactMatch) return exactMatch;

  // 2) brand + name 매칭 (AI가 "COSRX Advanced Snail..." 형태로 추천하는 경우)
  const brandMatch = products.find(p => {
    if (!p?.name || !p?.brand) return false;
    const fullName = `${p.brand} ${p.name}`.toLowerCase().trim();
    return fullName === lowerName || lowerName === fullName;
  });
  if (brandMatch) return brandMatch;

  // 3) 포함 매칭 - 이름이 5자 이상으로 충분히 구체적일 때만
  if (lowerName.length >= 5) {
    // name contains search OR search contains name
    const containsMatch = products.find(p => {
      if (!p?.name) return false;
      const pName = p.name.toLowerCase().trim();
      return pName.includes(lowerName) || lowerName.includes(pName);
    });
    if (containsMatch) return containsMatch;

    // brand+name contains search OR search contains brand+name
    return products.find(p => {
      if (!p?.name) return false;
      const pName = p.name.toLowerCase().trim();
      const fullName = p.brand ? `${p.brand} ${p.name}`.toLowerCase().trim() : pName;
      return fullName.includes(lowerName) || lowerName.includes(fullName);
    });
  }

  return undefined;
}

/**
 * 피부타입-제품 호환성 검증
 */
function checkSkinTypeCompatibility(
  product: Product,
  userSkinType: string | null | undefined
): boolean {
  if (!userSkinType) return true;
  if (!product.suitableFor || product.suitableFor.length === 0) return true;

  const normalizedUserType = userSkinType.toLowerCase();
  const normalizedSuitable = product.suitableFor.map(s => s.toLowerCase());

  // 'all' 또는 'all skin types'이면 항상 호환
  if (normalizedSuitable.some(s => s === 'all' || s.includes('all skin'))) return true;

  return normalizedSuitable.some(s => s.includes(normalizedUserType));
}

/**
 * 알레르기 성분 상세 체크
 * - 전체 성분 목록 + keyIngredients 모두 검사
 */
function checkAllergenSafety(
  product: Product,
  userAllergies: string[]
): { safe: boolean; foundAllergens: string[] } {
  if (!userAllergies || userAllergies.length === 0) return { safe: true, foundAllergens: [] };

  const foundAllergens: string[] = [];

  // 모든 성분 소스 합치기
  const allIngredients = [
    ...(product.ingredients || []),
    ...(product.keyIngredients || []),
  ].map(i => i?.toLowerCase()).filter(Boolean);

  for (const allergy of userAllergies) {
    if (!allergy) continue;
    const lowerAllergy = allergy.toLowerCase().trim();

    for (const ingredient of allIngredients) {
      if (ingredient.includes(lowerAllergy) || lowerAllergy.includes(ingredient)) {
        foundAllergens.push(`${allergy} (in ${product.name})`);
        break;
      }
    }
  }

  return { safe: foundAllergens.length === 0, foundAllergens };
}

/**
 * 빠른 로컬 검증 (API 호출 전)
 * - 제품 존재 여부 (실제 카탈로그 매칭)
 * - 알레르기 성분 검사 (전체 성분 기반)
 * - 피부타입 호환성 (suitableFor 기반)
 */
export function quickValidation(
  response: AgentResponse,
  state: ConsultationState,
  products: Product[]
): ValidationCriteria & { allergenDetails?: string[] } {
  const recommendedNames = response.recommendedProducts || [];

  // === 제품 존재 검증 ===
  let matchedCount = 0;
  const matchedProducts: Product[] = [];
  for (const name of recommendedNames) {
    if (!name) continue;
    const product = findProductByName(name, products);
    if (product) {
      matchedCount++;
      matchedProducts.push(product);
    }
  }

  // 추천된 제품 중 절반 이상이 카탈로그에 있으면 OK
  const productsExist = recommendedNames.length === 0 ||
    matchedCount >= Math.ceil(recommendedNames.length * 0.5);

  // === 알레르기 성분 검증 ===
  const userAllergies = (state.collectedInfo.allergies || []).filter(Boolean);
  let allergyFree = true;
  const allergenDetails: string[] = [];

  for (const product of matchedProducts) {
    const { safe, foundAllergens } = checkAllergenSafety(product, userAllergies);
    if (!safe) {
      allergyFree = false;
      allergenDetails.push(...foundAllergens);
    }
  }

  // === 피부타입 호환성 검증 ===
  const userSkinType = state.collectedInfo.skinType;
  let skinTypeMatch = true;
  if (userSkinType && matchedProducts.length > 0) {
    const incompatibleProducts = matchedProducts.filter(p =>
      p.suitableFor && p.suitableFor.length > 0 &&
      !checkSkinTypeCompatibility(p, userSkinType)
    );
    skinTypeMatch = incompatibleProducts.length < matchedProducts.length * 0.5;
  }

  return {
    skinTypeMatch,
    allergyFree,
    productsExist,
    languageMatch: true,
    reasoningQuality: true,
    allergenDetails: allergenDetails.length > 0 ? allergenDetails : undefined,
  };
}

/**
 * AI Judge 평가 실행 (로컬 검증만 - API 호출 제거)
 *
 * On-demand RAG 아키텍처에서는 검색된 제품(20-25개)만 받으므로
 * quickValidation만으로 충분. Gemini API 호출을 제거하여 토큰 절약.
 */
export async function evaluateRecommendation(
  userMessage: string,
  response: AgentResponse,
  state: ConsultationState,
  products: Product[],
  locale: string
): Promise<JudgeVerdict> {
  // 추천 제품이 없으면 PASS (검증 불필요)
  if (!response.recommendedProducts || response.recommendedProducts.length === 0) {
    return {
      verdict: 'PASS',
      reason: 'No products recommended, skipping validation',
      confidence: 100,
    };
  }

  // 로컬 검증 실행 (검색된 제품 대상)
  const quickResult = quickValidation(response, state, products);

  // 알레르기 → 즉시 FAIL (가장 치명적)
  if (!quickResult.allergyFree) {
    return {
      verdict: 'FAIL',
      reason: 'Recommended products contain allergens',
      confidence: 100,
      issues: [
        'Products contain ingredients the user is allergic to',
        ...(quickResult.allergenDetails || []),
      ],
    };
  }

  // 피부타입 비호환 → RETRY
  if (!quickResult.skinTypeMatch) {
    return {
      verdict: 'RETRY',
      reason: 'Some products are not suitable for user skin type',
      confidence: 50,
      issues: [`Products not suitable for ${state.collectedInfo.skinType} skin`],
      suggestions: ['Recommend products that match the user skin type'],
    };
  }

  // 제품 미존재 → RETRY
  if (!quickResult.productsExist) {
    return {
      verdict: 'RETRY',
      reason: 'Most recommended products not found in search results',
      confidence: 40,
      issues: ['Recommended products not in the search results'],
      suggestions: ['Only recommend products from the provided search results'],
    };
  }

  // 모든 검증 통과
  return {
    verdict: 'PASS',
    reason: 'Local validation passed (allergy, skin type, product existence)',
    confidence: 90,
  };
}
