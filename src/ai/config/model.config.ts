/**
 * AI 모델 설정
 * 모델명, temperature, thinkingBudget 등을 한 곳에서 관리
 */

export interface ModelConfig {
  /** Gemini 모델명 */
  model: string;
  /** 응답 다양성 (0.0 ~ 1.0) */
  temperature: number;
  /** Thinking Mode 토큰 예산 (0이면 비활성화) */
  thinkingBudget: number;
  /** 채팅 히스토리 최대 개수 */
  maxChatHistory: number;
  /** Judge 검증 최대 재시도 횟수 */
  maxRetries: number;
  /** Judge 검증 최소 신뢰도 (%) */
  minConfidence: number;
}

/**
 * AI 모델 설정
 *
 * 변경 시 이 파일만 수정하면 됩니다.
 * - model: Gemini 모델 변경
 * - temperature: 응답 창의성 조절 (낮을수록 일관성)
 * - thinkingBudget: Thinking Mode 토큰 예산
 */
export const AI_MODEL_CONFIG: ModelConfig = {
  model: 'gemini-2.5-flash-lite',
  temperature: 0.4,
  // Minimum thinking for tool calling decisions (~1K tokens)
  // 0 disables thinking entirely → model can't decide when to call tools
  thinkingBudget: 1024,
  // 6 messages = enough context with compact state tracking
  maxChatHistory: 6,
  maxRetries: 2,
  minConfidence: 70,
};

/**
 * RAG 설정
 */
export const RAG_CONFIG = {
  topK: 3,
  minScore: 0.65,
  // Reduced from 4000 to save ~500 tokens/call
  maxContextLength: 2000,
};

/**
 * 현재 모델 설정 가져오기
 */
export function getModelConfig(): ModelConfig {
  return AI_MODEL_CONFIG;
}

/**
 * RAG 설정 가져오기
 */
export function getRagConfig() {
  return RAG_CONFIG;
}
