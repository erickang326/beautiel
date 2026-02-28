/**
 * AI module - public API
 */

// Config
export {
  AI_MODEL_CONFIG,
  RAG_CONFIG,
  getModelConfig,
  getRagConfig,
  KOCO_PERSONA,
  getPersona,
  type ModelConfig,
  type PersonaConfig,
} from './config';

// Core Services
export {
  GeminiClient,
  getGeminiClient,
  sendMessageToGemini,
  sendMessageToGeminiAgent,
  getWelcomeAgentResponse,
  updateConsultationState,
  parseAgentResponse,
  createErrorResponse,
  createFallbackResponse,
  type ChatHistoryItem,
  type GeminiChatResponse,
  type FunctionCallData,
  type FunctionCallHandler,
  type FunctionCallAccumulator,
} from './core';

// Tools
export {
  getToolDeclarations,
} from './tools';

// Pipeline
export {
  orchestrateResponse,
  evaluateRecommendation,
  quickValidation,
  buildRetryPrompt,
  modifyResponseForRetry,
  updateStats,
  getStats,
  resetStats,
  JudgeVerdictSchema,
  DEFAULT_ORCHESTRATOR_CONFIG,
  type JudgeVerdict,
  type ValidationCriteria,
  type JudgeInput,
  type ValidationResult,
  type OrchestratorConfig,
  type ValidationStats,
} from './pipeline';

// Prompts
export {
  getSystemPrompt,
  getWelcomeMessage,
  getWelcomeResponse,
  getPersonalizedWelcomeResponse,
  WELCOME_MESSAGES,
  buildJudgePrompt,
} from './prompts';

// Utils
export {
  logTokenUsage,
  getSessionTotals,
  resetSessionTotals,
  formatTokenUsage,
  LANGUAGE_NAMES,
  getLanguageName,
  isRTL,
  SUPPORTED_LOCALES,
  type UsageMetadata,
} from './utils';

// Types (re-export from @/types/consultation for convenience)
export {
  initialConsultationState,
  calculateProgress,
  checklistLabels,
  type ConsultationSkinType,
  type ConsultationPhase,
  type CollectedInfo,
  type AgentResponse,
  type ConsultationState,
} from './types';
