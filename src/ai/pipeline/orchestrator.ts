/**
 * Orchestrator
 * Judge 검증과 RETRY 루프 관리
 */

import { Product } from '@/types/product';
import { AgentResponse, ConsultationState } from '@/types/consultation';
import { LocaleCode } from '@/types/locale';
import {
  OrchestratorConfig,
  DEFAULT_ORCHESTRATOR_CONFIG,
  ValidationResult
} from './types';
import { evaluateRecommendation } from './judge';

/**
 * 검증이 필요한지 확인
 */
function needsValidation(response: AgentResponse): boolean {
  // 제품 추천이 있을 때만 검증
  return (response.recommendedProducts?.length || 0) > 0;
}

/**
 * RETRY 프롬프트 생성 - Judge 피드백을 포함한 재시도 지시
 */
export function buildRetryPrompt(
  originalMessage: string,
  verdict: ValidationResult['verdict'],
  retryCount: number
): string {
  const issues = verdict.issues?.join(', ') || verdict.reason;
  const suggestions = verdict.suggestions?.join('. ') || '';

  return `[System: The previous recommendation had quality issues. Please generate a corrected response.]

ISSUES FOUND: ${issues}
${suggestions ? `SUGGESTIONS: ${suggestions}` : ''}

ORIGINAL USER MESSAGE: ${originalMessage}

CORRECTION INSTRUCTIONS:
- Only recommend products that exist in the provided product catalog
- NEVER include ingredients the user is allergic to
- Recommend products suitable for the user's skin type and concerns
- Provide clear, personalized reasoning for each recommendation
- This is retry attempt ${retryCount + 1}/3 - please be more careful

Please respond with the corrected JSON response.`;
}

/**
 * FAIL 시 사용자 메시지 (다국어 지원)
 */
const FAIL_MESSAGES: Record<string, string> = {
  'en': '\n\nTo give you the most accurate recommendation, could I ask a few more questions?',
  'ko': '\n\n더 정확한 추천을 위해 몇 가지 질문을 더 드려도 될까요?',
  'zh-CN': '\n\n为了给您更准确的推荐，我可以再问您几个问题吗？',
  'ja': '\n\nより正確なおすすめのために、もう少し質問してもよろしいですか？',
  'fr': '\n\nPour une recommandation plus précise, puis-je vous poser quelques questions supplémentaires ?',
  'es': '\n\nPara una recomendación más precisa, ¿puedo hacerle algunas preguntas más?',
  'ar': '\n\nللحصول على توصية أكثر دقة، هل يمكنني طرح بعض الأسئلة الإضافية؟',
  'ru': '\n\nДля более точной рекомендации, могу ли я задать вам еще несколько вопросов?',
};

/**
 * 검증 결과에 따른 응답 수정
 */
export function modifyResponseForRetry(
  response: AgentResponse,
  verdict: ValidationResult['verdict'],
  locale: LocaleCode = 'en'
): AgentResponse {
  // FAIL인 경우: 추천 제품 제거, 추가 정보 요청
  if (verdict.verdict === 'FAIL') {
    const failMessage = FAIL_MESSAGES[locale] || FAIL_MESSAGES['en'];
    return {
      ...response,
      recommendedProducts: [],
      productRecommendations: [],
      routineSummary: undefined,
      nextAction: 'continue_conversation',
      messageToUser: response.messageToUser + failMessage,
    };
  }

  return response;
}

/**
 * Orchestrator 메인 함수
 * 응답 생성 후 검증 및 재시도 관리
 *
 * @param generateResponse - 응답 생성 함수
 * @param generateWithRetryHint - RETRY 시 피드백을 포함한 재생성 함수 (선택)
 */
export async function orchestrateResponse(
  generateResponse: () => Promise<{ response: AgentResponse; rawText: string }>,
  userMessage: string,
  state: ConsultationState,
  products: Product[],
  locale: LocaleCode,
  config: OrchestratorConfig = DEFAULT_ORCHESTRATOR_CONFIG,
  generateWithRetryHint?: (retryPrompt: string) => Promise<{ response: AgentResponse; rawText: string }>
): Promise<{
  response: AgentResponse;
  rawText: string;
  validation?: ValidationResult;
}> {
  if (!config.enableJudge) {
    const result = await generateResponse();
    return result;
  }

  let retryCount = 0;
  let lastResult = await generateResponse();
  let lastValidation: ValidationResult | undefined;

  while (retryCount < config.maxRetries) {
    // 검증이 필요 없으면 바로 반환
    if (!needsValidation(lastResult.response)) {
      return { ...lastResult, validation: lastValidation };
    }

    // Judge 평가 실행
    const verdict = await evaluateRecommendation(
      userMessage,
      lastResult.response,
      state,
      products,
      locale
    );

    lastValidation = {
      criteria: {
        skinTypeMatch: !verdict.issues?.some(i => i.toLowerCase().includes('skin type')),
        allergyFree: verdict.verdict !== 'FAIL' || !verdict.issues?.some(i => i.toLowerCase().includes('allerg')),
        productsExist: !verdict.issues?.some(i => i.toLowerCase().includes('catalog') || i.toLowerCase().includes('not found')),
        languageMatch: !verdict.issues?.some(i => i.toLowerCase().includes('language')),
        reasoningQuality: verdict.confidence >= config.minConfidence,
      },
      verdict,
      metadata: {
        evaluatedAt: Date.now(),
        retryCount,
      },
    };

    // PASS면 반환
    if (verdict.verdict === 'PASS' && verdict.confidence >= config.minConfidence) {
      console.log(`Orchestrator: PASS (confidence: ${verdict.confidence}%, retries: ${retryCount})`);
      return { ...lastResult, validation: lastValidation };
    }

    // FAIL이면 응답 수정 후 반환 (다국어 메시지 포함)
    if (verdict.verdict === 'FAIL') {
      console.log(`Orchestrator: FAIL - ${verdict.reason}`);
      const modifiedResponse = modifyResponseForRetry(lastResult.response, verdict, locale);
      return {
        response: modifiedResponse,
        rawText: lastResult.rawText,
        validation: lastValidation,
      };
    }

    // RETRY면 피드백을 포함한 재시도
    if (verdict.verdict === 'RETRY') {
      console.log(`Orchestrator: RETRY (attempt ${retryCount + 1}/${config.maxRetries}) - ${verdict.reason}`);
      retryCount++;

      if (retryCount < config.maxRetries) {
        const retryPrompt = buildRetryPrompt(userMessage, verdict, retryCount);

        // generateWithRetryHint가 있으면 피드백 포함 재생성, 없으면 기본 재생성
        if (generateWithRetryHint) {
          lastResult = await generateWithRetryHint(retryPrompt);
        } else {
          lastResult = await generateResponse();
        }
      }
    }
  }

  // 최대 재시도 횟수 초과
  console.log(`Orchestrator: Max retries exceeded, returning last result`);
  return { ...lastResult, validation: lastValidation };
}

/**
 * 검증 통계 (디버깅/모니터링용)
 */
export interface ValidationStats {
  totalValidations: number;
  passCount: number;
  retryCount: number;
  failCount: number;
  averageConfidence: number;
}

let stats: ValidationStats = {
  totalValidations: 0,
  passCount: 0,
  retryCount: 0,
  failCount: 0,
  averageConfidence: 0,
};

export function updateStats(verdict: ValidationResult['verdict']): void {
  stats.totalValidations++;

  switch (verdict.verdict) {
    case 'PASS':
      stats.passCount++;
      break;
    case 'RETRY':
      stats.retryCount++;
      break;
    case 'FAIL':
      stats.failCount++;
      break;
  }

  // 평균 confidence 업데이트
  const prevTotal = stats.averageConfidence * (stats.totalValidations - 1);
  stats.averageConfidence = (prevTotal + verdict.confidence) / stats.totalValidations;
}

export function getStats(): ValidationStats {
  return { ...stats };
}

export function resetStats(): void {
  stats = {
    totalValidations: 0,
    passCount: 0,
    retryCount: 0,
    failCount: 0,
    averageConfidence: 0,
  };
}
