/**
 * 제품 이름 매칭 유틸리티
 * AI가 추천한 제품명과 카탈로그 제품을 정확하게 매칭
 */

import { Product } from '@/types/product';

/**
 * 문자열 정규화 (비교용)
 */
function normalize(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[''`]/g, "'")  // 어포스트로피 통일
    .replace(/\s+/g, ' ');   // 다중 공백 제거
}

/**
 * 두 문자열 간 단어 기반 유사도 점수 계산 (Jaccard + 가중치)
 */
function wordSimilarity(a: string, b: string): number {
  const wordsA = new Set(normalize(a).split(/\s+/).filter(w => w.length > 1));
  const wordsB = new Set(normalize(b).split(/\s+/).filter(w => w.length > 1));

  if (wordsA.size === 0 || wordsB.size === 0) return 0;

  let intersection = 0;
  for (const word of wordsA) {
    if (wordsB.has(word)) intersection++;
  }

  const union = new Set([...wordsA, ...wordsB]).size;
  return intersection / union;
}

/**
 * 브랜드 이름이 포함되어 있는지 확인
 */
function brandMatch(productName: string, catalogName: string): boolean {
  const pWords = normalize(productName).split(/\s+/);
  const cWords = normalize(catalogName).split(/\s+/);

  // 첫 단어(보통 브랜드)가 일치하면 보너스
  if (pWords.length > 0 && cWords.length > 0 && pWords[0] === cWords[0]) {
    return true;
  }
  return false;
}

export interface MatchResult {
  product: Product;
  score: number;
  matchType: 'exact' | 'contains' | 'word-similarity';
}

/**
 * AI가 추천한 제품명으로 카탈로그에서 최적 매칭 찾기
 *
 * 매칭 우선순위:
 * 1. 정확한 이름 일치 (score: 1.0)
 * 2. 한쪽이 다른 쪽을 포함 (score: 0.8~0.9)
 * 3. 단어 기반 유사도 (score: 0.0~0.7)
 */
export function findBestMatch(
  recommendedName: string,
  products: Product[],
  minScore: number = 0.4
): MatchResult | null {
  if (!recommendedName || recommendedName.trim().length < 3) return null;

  const normalizedRec = normalize(recommendedName);
  let bestMatch: MatchResult | null = null;

  for (const product of products) {
    if (!product.name) continue;
    const normalizedCat = normalize(product.name);

    // 1) 정확 매칭
    if (normalizedRec === normalizedCat) {
      return { product, score: 1.0, matchType: 'exact' };
    }

    // 2) 포함 매칭
    if (normalizedCat.includes(normalizedRec) || normalizedRec.includes(normalizedCat)) {
      // 긴 쪽이 짧은 쪽을 포함하는 경우 (비율로 점수 결정)
      const shorter = Math.min(normalizedRec.length, normalizedCat.length);
      const longer = Math.max(normalizedRec.length, normalizedCat.length);
      const containsScore = 0.7 + (shorter / longer) * 0.3; // 0.7 ~ 1.0

      if (!bestMatch || containsScore > bestMatch.score) {
        bestMatch = { product, score: containsScore, matchType: 'contains' };
      }
      continue;
    }

    // 3) 단어 기반 유사도
    let simScore = wordSimilarity(normalizedRec, normalizedCat);

    // 브랜드 매칭 보너스
    if (brandMatch(recommendedName, product.name)) {
      simScore = Math.min(simScore + 0.15, 1.0);
    }

    if (simScore >= minScore && (!bestMatch || simScore > bestMatch.score)) {
      bestMatch = { product, score: simScore, matchType: 'word-similarity' };
    }
  }

  return bestMatch;
}

/**
 * 여러 추천 제품명에 대해 일괄 매칭
 */
export function findAllMatches(
  recommendedNames: string[],
  products: Product[],
  minScore: number = 0.4
): Map<string, MatchResult | null> {
  const results = new Map<string, MatchResult | null>();

  for (const name of recommendedNames) {
    results.set(name, findBestMatch(name, products, minScore));
  }

  return results;
}
