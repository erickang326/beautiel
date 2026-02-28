/**
 * AI 타입 모듈
 */

// Consultation 타입 re-export
export {
  initialConsultationState,
  calculateProgress,
  checklistLabels,
  ROUTINE_STEP_INFO,
  type ConsultationSkinType,
  type ConsultationPhase,
  type CollectedInfo,
  type AgentResponse,
  type ConsultationState,
  type RoutineStep,
  type ProductRecommendation,
  type RoutineSummary,
} from './consultation.types';

// Pipeline 타입 re-export
export {
  JudgeVerdictSchema,
  DEFAULT_ORCHESTRATOR_CONFIG,
  type JudgeVerdict,
  type ValidationCriteria,
  type JudgeInput,
  type ValidationResult,
  type OrchestratorConfig,
} from '../pipeline/types';
