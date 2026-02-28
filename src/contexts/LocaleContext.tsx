'use client';

/**
 * 언어 Context
 * 앱 전체의 언어 상태 관리
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, ReactNode } from 'react';
import { LocaleCode, SUPPORTED_LANGUAGES, DEFAULT_LOCALE } from '@/types/locale';
import { detectBrowserLocale, getSavedLocale, saveLocale, getLocaleDirection } from '@/config/i18n';

interface LocaleContextType {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  direction: 'ltr' | 'rtl';
  isRTL: boolean;
  languages: typeof SUPPORTED_LANGUAGES;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

interface LocaleProviderProps {
  children: ReactNode;
}

export function LocaleProvider({ children }: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<LocaleCode>(DEFAULT_LOCALE);

  // 클라이언트에서 저장된 언어 또는 브라우저 감지 언어 적용
  useEffect(() => {
    const saved = getSavedLocale();
    if (saved) {
      setLocaleState(saved);
    } else {
      const detected = detectBrowserLocale();
      if (detected !== DEFAULT_LOCALE) {
        setLocaleState(detected);
      }
    }
  }, []);

  const direction = getLocaleDirection(locale);
  const isRTL = direction === 'rtl';

  // 언어 변경 메모이제이션 (useCallback)
  const setLocale = useCallback((newLocale: LocaleCode) => {
    setLocaleState(newLocale);
    saveLocale(newLocale);
  }, []);

  // HTML에 방향 속성 설정
  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = locale;
  }, [locale, direction]);

  // Context value 메모이제이션 (useMemo)
  const value = useMemo<LocaleContextType>(() => ({
    locale,
    setLocale,
    direction,
    isRTL,
    languages: SUPPORTED_LANGUAGES,
  }), [locale, setLocale, direction, isRTL]);

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextType {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}

export default LocaleContext;
