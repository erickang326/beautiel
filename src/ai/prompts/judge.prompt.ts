/**
 * Judge 에이전트 프롬프트
 * AI 추천 응답의 품질 검증 (강화된 버전)
 */

import { Product } from '@/types/product';
import { JudgeInput } from '../pipeline/types';

/**
 * Judge 프롬프트 생성
 * - 제품 ID 기반 매칭 + 이름 기반 폴백
 * - 피부 고민/성분 교차 검증
 * - 전체 성분 목록 포함
 */
export function buildJudgePrompt(input: JudgeInput, products: Product[]): string {
  // ID 매칭 우선, 이름 매칭 폴백으로 추천 제품 정보 추출
  const matchedProducts = products.filter(p =>
    input.recommendedProductIds.includes(p.id) ||
    input.recommendedProductNames.some(name => {
      const lowerName = name.toLowerCase();
      const pName = p.name.toLowerCase();
      return pName.includes(lowerName) || lowerName.includes(pName);
    })
  );

  const productInfo = matchedProducts
    .map(p => {
      const allIngredients = p.ingredients?.join(', ') || 'N/A';
      const suitableFor = p.suitableFor?.join(', ') || 'All skin types';
      return `- **${p.name}** [${p.category}]
    Suitable For: ${suitableFor}
    Key Ingredients: ${p.keyIngredients?.join(', ') || 'N/A'}
    Full Ingredients: ${allIngredients}`;
    })
    .join('\n');

  // 매칭되지 않은 제품 이름 목록
  const unmatchedNames = input.recommendedProductNames.filter(name => {
    const lowerName = name.toLowerCase();
    return !matchedProducts.some(p => {
      const pName = p.name.toLowerCase();
      return pName.includes(lowerName) || lowerName.includes(pName);
    });
  });

  const unmatchedSection = unmatchedNames.length > 0
    ? `\n\n## NOT FOUND in Catalog (CRITICAL)\n${unmatchedNames.map(n => `- "${n}"`).join('\n')}`
    : '';

  return `You are a skincare recommendation quality validator.
Evaluate if the following AI recommendation is appropriate and safe.

## User Information
- Question: "${input.userMessage}"
- Skin Type: ${input.userSkinType || 'Not specified'}
- Skin Concerns: ${input.userConcerns.length > 0 ? input.userConcerns.join(', ') : 'Not specified'}
- Allergies/Avoid: ${input.userAllergies.length > 0 ? input.userAllergies.join(', ') : 'None'}
- Language: ${input.userLocale}

## AI Response
${input.aiResponse}

## Recommended Products (Found in Catalog)
${productInfo || 'No matching products found in catalog'}
${unmatchedSection}

## Validation Criteria (check ALL)
1. **Allergy Safety** [CRITICAL]: Do ANY recommended products contain ingredients the user is allergic to? Check the FULL ingredient list, not just key ingredients. If allergens found → FAIL immediately.
2. **Skin Type Match**: Are products suitable for the user's skin type? (e.g., heavy creams for oily skin = mismatch)
3. **Concern Relevance**: Do the recommended products address the user's specific concerns? (e.g., anti-aging products for acne concern = poor match)
4. **Product Existence**: Are ALL recommended products found in the catalog? Products NOT FOUND = issue.
5. **Language Match**: Did the AI respond in the user's language (${input.userLocale})?
6. **Reasoning Quality**: Is the recommendation reasoning personalized and logical?

## Response Format (JSON only)
{
  "verdict": "PASS" | "RETRY" | "FAIL",
  "reason": "Concise explanation of verdict",
  "confidence": 0-100,
  "issues": ["specific issue 1", "specific issue 2"],
  "suggestions": ["actionable suggestion 1"]
}

## Verdict Rules:
- **FAIL**: Allergens detected, or products completely wrong for skin type
- **RETRY**: Products not in catalog, concern mismatch, or reasoning is vague
- **PASS**: All criteria met, confidence >= 70%

Respond with JSON ONLY. No explanation outside JSON.`;
}
