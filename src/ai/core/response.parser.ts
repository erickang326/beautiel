/**
 * AI response parser
 * Simplified for Function Calling architecture
 * JSON parsing removed - function calling provides structured data
 */

import { AgentResponse, ConsultationState } from '@/types/consultation';
import { LocaleCode } from '@/types/locale';

/**
 * Error response
 */
export function createErrorResponse(locale: LocaleCode, type: 'api_key' | 'general'): AgentResponse {
  const messages: Record<string, Record<string, string>> = {
    'en': {
      'api_key': "I'm sorry, I cannot connect to the server right now. Please try again later.",
      'general': "I apologize, I'm having trouble processing your request. Please try again.",
    },
    'ko': {
      'api_key': "죄송합니다. 현재 서버에 연결할 수 없습니다. 나중에 다시 시도해 주세요.",
      'general': "죄송합니다. 요청을 처리하는 데 문제가 발생했습니다. 다시 시도해 주세요.",
    },
    'zh-CN': {
      'api_key': "抱歉，当前无法连接服务器。请稍后再试。",
      'general': "抱歉，处理您的请求时遇到问题。请重试。",
    },
    'ja': {
      'api_key': "申し訳ありませんが、現在サーバーに接続できません。後でもう一度お試しください。",
      'general': "申し訳ありませんが、リクエストの処理に問題が発生しました。もう一度お試しください。",
    },
  };

  return {
    thought: `Error occurred: ${type}`,
    collectedInfo: {},
    nextAction: 'continue_conversation',
    currentPhase: 'greeting',
    messageToUser: messages[locale]?.[type] || messages['en'][type],
    checklist: {
      hasSkinType: false,
      hasConcerns: false,
      hasAllergies: false,
      hasCurrentProducts: false,
      hasPreferenceType: false,
      readyToRecommend: false,
    },
  };
}

/**
 * Fallback response when text is available but no structured data
 */
export function createFallbackResponse(text: string, state: ConsultationState): AgentResponse {
  let cleanedText = text.trim();

  if (!cleanedText || cleanedText.length < 5) {
    cleanedText = "I'm here to help! Could you tell me about your skin type and concerns?";
  }

  return {
    thought: 'Fallback: text-only response',
    collectedInfo: state.collectedInfo,
    nextAction: 'continue_conversation',
    currentPhase: state.phase,
    messageToUser: cleanedText,
    checklist: state.checklist,
  };
}

/**
 * Legacy JSON parser - kept for backward compatibility
 * With Function Calling, this is rarely needed
 */
export function parseAgentResponse(responseText: string): AgentResponse | null {
  try {
    let jsonStr = responseText;
    const jsonMatch = responseText.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1];
    } else {
      const jsonStartIndex = responseText.indexOf('{');
      const jsonEndIndex = responseText.lastIndexOf('}');
      if (jsonStartIndex !== -1 && jsonEndIndex !== -1 && jsonEndIndex > jsonStartIndex) {
        jsonStr = responseText.slice(jsonStartIndex, jsonEndIndex + 1);
      } else {
        return null;
      }
    }

    const parsed = JSON.parse(jsonStr) as AgentResponse;
    if (!parsed.messageToUser || !parsed.checklist) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
