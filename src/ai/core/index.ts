/**
 * AI core module
 */

export {
  GeminiClient,
  getGeminiClient,
  type ChatHistoryItem,
  type GeminiChatResponse,
  type FunctionCallData,
  type FunctionCallHandler,
} from './gemini.client';

export {
  parseAgentResponse,
  createErrorResponse,
  createFallbackResponse,
} from './response.parser';

export {
  sendMessageToGemini,
  sendMessageToGeminiAgent,
  getWelcomeAgentResponse,
  updateConsultationState,
} from './chat.service';

export {
  createAccumulator,
  createFunctionCallHandler,
  buildAgentResponse,
  type FunctionCallAccumulator,
} from './function-handler';
