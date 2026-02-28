/**
 * 앱 상수 정의
 */

// 앱 정보
export const APP_CONFIG = {
  name: 'Beautiel',
  fullName: 'Beautiel',
  tagline: 'Your AI Skincare Consultant',
  description: 'AI-powered K-Beauty skincare consultation platform',
};

// 브랜드 정보
export const BRAND_NAME = 'Beautiel';
export const CHATBOT_NAME = 'KOCO';
export const CHATBOT_FULL_NAME = 'Korean Cosmetics Coordinator';

// 색상 팔레트 - Pink Theme (K-Beauty)
export const COLORS = {
  primary: '#f4258c',           // 핫 핑크 (브랜드 컬러)
  primaryHover: '#d91e7a',      // 핑크 호버
  accent: '#f4258c',            // 액센트 (동일)
  background: '#f8f5f7',        // 라이트 핑크 배경
  backgroundDark: '#1c0d14',    // 다크 모드 배경 (버건디)
  text: '#1c0d14',              // 메인 텍스트 (다크 버건디)
  textMuted: '#9c4973',         // 연한 텍스트 (모브/와인)
  border: '#e8cedb',            // 테두리 (라이트 핑크)
  surface: '#f4e7ed',           // 표면 색상 (베리 라이트 핑크)
  white: '#FFFFFF',
};

// 제품 카테고리 (표시용)
export const PRODUCT_CATEGORIES = [
  { value: 'Cleanser', label: 'Cleanser' },
  { value: 'Toner', label: 'Toner' },
  { value: 'Serum', label: 'Serum' },
  { value: 'Moisturizer', label: 'Moisturizer' },
  { value: 'Sunscreen', label: 'Sunscreen' },
  { value: 'Mask', label: 'Mask' },
  { value: 'Eye Care', label: 'Eye Care' },
  { value: 'Lip Care', label: 'Lip Care' },
] as const;

// 피부 타입
export const SKIN_TYPES = [
  { value: 'Oily', label: 'Oily Skin' },
  { value: 'Dry', label: 'Dry Skin' },
  { value: 'Combination', label: 'Combination Skin' },
  { value: 'Sensitive', label: 'Sensitive Skin' },
  { value: 'Normal', label: 'Normal Skin' },
  { value: 'All', label: 'All Skin Types' },
] as const;

// 피부 고민 (Skin Concerns)
export const SKIN_CONCERNS = [
  { value: 'Dryness', label: 'Dryness', icon: 'water_drop' },
  { value: 'Acne', label: 'Acne', icon: 'bubble_chart' },
  { value: 'Aging', label: 'Aging', icon: 'elderly' },
  { value: 'Dullness', label: 'Dullness', icon: 'brightness_5' },
  { value: 'Pores', label: 'Large Pores', icon: 'radio_button_unchecked' },
  { value: 'Redness', label: 'Redness', icon: 'favorite' },
  { value: 'Dark Spots', label: 'Dark Spots', icon: 'contrast' },
  { value: 'Sensitivity', label: 'Sensitivity', icon: 'warning' },
] as const;

// Baumann 피부타입 시스템 축 라벨
export const BAUMANN_AXES_LABELS = {
  hydration: {
    label: 'Hydration',
    D: { label: 'Dry', icon: 'water_drop', color: '#E8B4A0' },
    O: { label: 'Oily', icon: 'oil_barrel', color: '#A0C8E8' },
  },
  sensitivity: {
    label: 'Sensitivity',
    S: { label: 'Sensitive', icon: 'warning', color: '#E8A0A0' },
    R: { label: 'Resistant', icon: 'shield', color: '#A0E8A0' },
  },
  pigmentation: {
    label: 'Pigmentation',
    P: { label: 'Pigmented', icon: 'contrast', color: '#C8A0E8' },
    N: { label: 'Non-pigmented', icon: 'brightness_high', color: '#E8E0A0' },
  },
  wrinkle: {
    label: 'Wrinkle',
    W: { label: 'Wrinkle-prone', icon: 'elderly', color: '#C8C8C8' },
    T: { label: 'Tight', icon: 'fitness_center', color: '#A0E8C8' },
  },
} as const;

// API 설정 (레거시 호환성 - 새 코드는 @/ai/config 사용 권장)
export { AI_MODEL_CONFIG as API_CONFIG } from '@/ai';
