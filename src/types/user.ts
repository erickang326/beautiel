/**
 * 사용자 관련 타입 정의
 */

import { LocaleCode } from './locale';
import { SkinType } from './product';

// 주소 (order.ts 제거 후 인라인 정의)
export interface Address {
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone?: string;
  isDefault?: boolean;
}
import type { BaumannSkinType, BaumannAxes, BaumannQuizAnswers } from './baumann';

// 사용자 역할
export type UserRole = 'customer' | 'admin';

// 스킨케어 프로필
export interface SkinProfile {
  skinType: SkinType;
  concerns: string[];           // 피부 고민 (예: ['Acne', 'Aging', 'Dryness'])
  allergies: string[];          // 알레르기/피해야 할 성분
  preferences: string[];        // 선호 성분
  currentRoutine?: string[];    // 현재 사용 중인 제품 카테고리 (예: ['Cleanser', 'Toner', 'Moisturizer'])

  // Baumann 16 Skin Type (optional — set when user completes quiz)
  baumannType?: BaumannSkinType;           // 4-letter code, e.g., 'DSPW'
  baumannAxes?: BaumannAxes;               // Decomposed 4-axis profile
  baumannQuizAnswers?: BaumannQuizAnswers; // Raw quiz answers (for retake)
  baumannQuizDate?: string;                // ISO date string of quiz completion
}

// 사용자
export interface User {
  id: string;                   // Firebase Auth UID
  email: string;
  displayName?: string;
  photoURL?: string;
  phone?: string;

  // 역할
  role: UserRole;

  // 설정
  preferredLocale: LocaleCode;

  // 스킨케어 프로필
  skinProfile?: SkinProfile;

  // 주소록
  addresses: Address[];
  defaultAddressIndex?: number;

  // 위시리스트
  wishlist: string[];           // Product IDs

  // 메타
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
}

// 사용자 등록용
export interface UserInput {
  email: string;
  displayName?: string;
  preferredLocale?: LocaleCode;
}

// 인증 상태
export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}
