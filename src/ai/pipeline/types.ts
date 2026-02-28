/**
 * Judge 패턴 타입 정의
 * AI 응답 품질 검증을 위한 스키마
 */

import { z } from 'zod';

/**
 * Judge 판정 결과 스키마
 */
export const JudgeVerdictSchema = z.object({
  verdict: z.enum(['PASS', 'FAIL', 'RETRY']),
  reason: z.string(),
  confidence: z.number().min(0).max(100),
  issues: z.array(z.string()).optional(),
  suggestions: z.array(z.string()).optional(),
});

export type JudgeVerdict = z.infer<typeof JudgeVerdictSchema>;

/**
 * 검증 기준
 */
export interface ValidationCriteria {
  // 피부타입 일치 여부
  skinTypeMatch: boolean;
  // 알레르기 성분 제외 여부
  allergyFree: boolean;
  // 제품 존재 여부 (카탈로그 내)
  productsExist: boolean;
  // 언어 일치 여부
  languageMatch: boolean;
  // 추천 이유 적절성
  reasoningQuality: boolean;
}

/**
 * Judge 입력 데이터
 */
export interface JudgeInput {
  userMessage: string;
  aiResponse: string;
  recommendedProductIds: string[];
  recommendedProductNames: string[];
  userSkinType?: string | null;
  userConcerns: string[];
  userAllergies: string[];
  userLocale: string;
  availableProductIds: string[];
}

/**
 * 검증 결과 상세
 */
export interface ValidationResult {
  criteria: ValidationCriteria;
  verdict: JudgeVerdict;
  metadata: {
    evaluatedAt: number;
    retryCount: number;
  };
}

/**
 * Orchestrator 설정
 */
export interface OrchestratorConfig {
  maxRetries: number;
  minConfidence: number;
  enableJudge: boolean;
}

export const DEFAULT_ORCHESTRATOR_CONFIG: OrchestratorConfig = {
  maxRetries: 2,
  minConfidence: 70,
  enableJudge: true,
};
