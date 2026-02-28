/**
 * Consultation State Types for Agent Loop Pattern
 * AI가 상담 중 수집하는 정보와 상태를 관리
 */

// 상담용 피부 타입 (AI 응답용, lowercase)
export type ConsultationSkinType = 'oily' | 'dry' | 'combination' | 'sensitive' | 'normal' | null;

// ============================================
// 스킨케어 루틴 추천 관련 타입
// ============================================

// 한국 스킨케어 루틴 5단계
export type RoutineStep = 'cleanse' | 'tone' | 'treat' | 'moisturize' | 'protect';

// 루틴 단계 정보 (UI 표시용)
export const ROUTINE_STEP_INFO: Record<RoutineStep, { order: number; label: string; icon: string }> = {
  cleanse: { order: 1, label: 'Cleanse', icon: 'water_drop' },
  tone: { order: 2, label: 'Tone', icon: 'opacity' },
  treat: { order: 3, label: 'Treat', icon: 'science' },
  moisturize: { order: 4, label: 'Moisturize', icon: 'spa' },
  protect: { order: 5, label: 'Protect', icon: 'wb_sunny' },
};

// AI가 반환하는 제품별 추천 정보
export interface ProductRecommendation {
  productName: string;           // 제품명 (DB 매칭용)
  routineStep: RoutineStep;      // 루틴 단계
  keyIngredients: string[];      // 주요 효능 성분 2-3개
  feature: string;               // AI 생성 한줄 특징
  reason: string;                // 사용자 맞춤 추천 이유
  isPrimary: boolean;            // 해당 단계의 메인 추천 여부 (첫번째 = true)
}

// 루틴 요약 정보
export interface RoutineSummary {
  title: string;                 // "건성 피부를 위한 고보습 루틴"
  description: string;           // 전체 루틴 설명
  targetSkinType: ConsultationSkinType;
  targetConcerns: string[];      // 타겟 피부 고민들
}

// 상담 단계
export type ConsultationPhase =
  | 'greeting'           // 초기 인사
  | 'gathering_skin_type' // 피부 타입 수집
  | 'gathering_concerns'  // 고민 수집
  | 'gathering_allergies' // 알레르기 수집
  | 'gathering_current'   // 현재 사용 제품 수집
  | 'gathering_preference'// 추천 유형 확인 (단일/루틴)
  | 'ready_to_recommend'  // 추천 준비 완료
  | 'recommending'        // 추천 중
  | 'follow_up';          // 후속 질문/대화

// 수집된 상담 정보
export interface CollectedInfo {
  skinType: ConsultationSkinType;
  concerns: string[];           // 피부 고민들 (acne, dryness, aging 등)
  allergies: string[];          // 알레르기/피해야 할 성분
  currentProducts: string[];    // 현재 사용 중인 제품
  pastExperience: {
    liked: string[];            // 효과 좋았던 제품
    disliked: string[];         // 효과 없거나 나빴던 제품
  };
  preferenceType: 'single' | 'routine' | null;  // 단일 제품 vs 루틴 추천
  budget: { min?: number; max?: number } | null; // 예산 범위 USD (선택사항)
}

// AI 응답의 구조화된 형식
export interface AgentResponse {
  // 내부 추론 과정 (사용자에게 보이지 않음)
  thought: string;

  // 현재까지 수집된 정보 (업데이트)
  collectedInfo: Partial<CollectedInfo>;

  // 다음 행동
  nextAction:
    | 'ask_skin_type'
    | 'ask_concerns'
    | 'ask_allergies'
    | 'ask_current_products'
    | 'ask_past_experience'
    | 'ask_preference_type'
    | 'make_recommendation'
    | 'answer_question'
    | 'continue_conversation';

  // 현재 단계 완료 여부
  currentPhase: ConsultationPhase;

  // 사용자에게 보여줄 메시지
  messageToUser: string;

  // 추천 제품 (추천 단계에서만) - 레거시, productRecommendations 사용 권장
  recommendedProducts?: string[];

  // 새로운 제품 추천 형식 (상세 정보 포함)
  productRecommendations?: ProductRecommendation[];

  // 루틴 요약 (루틴 추천 시)
  routineSummary?: RoutineSummary;

  // 상담 완료 여부 체크리스트
  checklist: {
    hasSkinType: boolean;
    hasConcerns: boolean;
    hasAllergies: boolean;
    hasCurrentProducts: boolean;
    hasPreferenceType: boolean;
    readyToRecommend: boolean;
  };
}

// 전체 상담 상태
export interface ConsultationState {
  phase: ConsultationPhase;
  collectedInfo: CollectedInfo;
  checklist: AgentResponse['checklist'];
  history: {
    phase: ConsultationPhase;
    action: string;
    timestamp: number;
  }[];
}

// 초기 상담 상태
export const initialConsultationState: ConsultationState = {
  phase: 'greeting',
  collectedInfo: {
    skinType: null,
    concerns: [],
    allergies: [],
    currentProducts: [],
    pastExperience: {
      liked: [],
      disliked: []
    },
    preferenceType: null,
    budget: null
  },
  checklist: {
    hasSkinType: false,
    hasConcerns: false,
    hasAllergies: false,
    hasCurrentProducts: false,
    hasPreferenceType: false,
    readyToRecommend: false
  },
  history: []
};

// 상담 진행률 계산 (0-100%)
export function calculateProgress(checklist: AgentResponse['checklist']): number {
  const items = [
    checklist.hasSkinType,
    checklist.hasConcerns,
    checklist.hasAllergies,
    checklist.hasCurrentProducts,
    checklist.hasPreferenceType
  ];
  const completed = items.filter(Boolean).length;
  return Math.round((completed / items.length) * 100);
}

// 체크리스트 아이템 라벨
export const checklistLabels: Record<keyof AgentResponse['checklist'], string> = {
  hasSkinType: 'Skin Type',
  hasConcerns: 'Skin Concerns',
  hasAllergies: 'Allergies',
  hasCurrentProducts: 'Current Routine',
  hasPreferenceType: 'Preference',
  readyToRecommend: 'Ready'
};
