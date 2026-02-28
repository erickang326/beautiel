'use client';

/**
 * UserPreferencesContext
 * localStorage 기반 사용자 데이터 관리 (회원가입 불필요)
 * - 피부 프로필 (Baumann 결과, 피부 고민, 알레르기)
 * - 대화 기록 메타데이터
 */

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import type { BaumannAxes } from '@/types/baumann';

// localStorage 키
const STORAGE_KEYS = {
  skinProfile: 'beautiel-skin-profile',
  preferences: 'beautiel-preferences',
};

// 피부 프로필 인터페이스
export interface SkinProfile {
  baumannType?: string;          // 'DSPW' 등 4글자 코드
  baumannAxes?: BaumannAxes;
  concerns: string[];
  allergies: string[];
  completedQuiz: boolean;
  updatedAt: string;
}

// 사용자 환경설정
export interface UserPrefs {
  locale?: string;
  theme?: string;
}

interface UserPreferencesContextValue {
  skinProfile: SkinProfile;
  setSkinProfile: (profile: Partial<SkinProfile>) => void;
  resetSkinProfile: () => void;
  hasCompletedQuiz: boolean;
}

const defaultSkinProfile: SkinProfile = {
  concerns: [],
  allergies: [],
  completedQuiz: false,
  updatedAt: new Date().toISOString(),
};

const UserPreferencesContext = createContext<UserPreferencesContextValue | null>(null);

function loadFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveToStorage(key: string, value: unknown) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage 용량 초과 시 무시
  }
}

export function UserPreferencesProvider({ children }: { children: ReactNode }) {
  const [skinProfile, setSkinProfileState] = useState<SkinProfile>(defaultSkinProfile);
  const [loaded, setLoaded] = useState(false);

  // 초기 로드
  useEffect(() => {
    const saved = loadFromStorage<SkinProfile>(STORAGE_KEYS.skinProfile, defaultSkinProfile);
    setSkinProfileState(saved);
    setLoaded(true);
  }, []);

  // 피부 프로필 업데이트
  const setSkinProfile = useCallback((partial: Partial<SkinProfile>) => {
    setSkinProfileState(prev => {
      const updated = { ...prev, ...partial, updatedAt: new Date().toISOString() };
      saveToStorage(STORAGE_KEYS.skinProfile, updated);
      return updated;
    });
  }, []);

  // 피부 프로필 초기화
  const resetSkinProfile = useCallback(() => {
    setSkinProfileState(defaultSkinProfile);
    saveToStorage(STORAGE_KEYS.skinProfile, defaultSkinProfile);
  }, []);

  // 로드 전에는 기본값 제공 (hydration mismatch 방지)
  if (!loaded) {
    return (
      <UserPreferencesContext.Provider value={{
        skinProfile: defaultSkinProfile,
        setSkinProfile,
        resetSkinProfile,
        hasCompletedQuiz: false,
      }}>
        {children}
      </UserPreferencesContext.Provider>
    );
  }

  return (
    <UserPreferencesContext.Provider value={{
      skinProfile,
      setSkinProfile,
      resetSkinProfile,
      hasCompletedQuiz: skinProfile.completedQuiz,
    }}>
      {children}
    </UserPreferencesContext.Provider>
  );
}

export function useUserPreferences() {
  const context = useContext(UserPreferencesContext);
  if (!context) {
    throw new Error('useUserPreferences must be used within UserPreferencesProvider');
  }
  return context;
}
