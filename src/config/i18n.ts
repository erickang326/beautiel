/**
 * i18n 설정
 */

import { LocaleCode, SUPPORTED_LANGUAGES, DEFAULT_LOCALE } from '@/types/locale';

// 언어 관련 설정
export const i18nConfig = {
  defaultLocale: DEFAULT_LOCALE,
  supportedLocales: SUPPORTED_LANGUAGES.map(l => l.code),
  fallbackLocale: 'en' as LocaleCode,
};

// 브라우저 언어 감지
export function detectBrowserLocale(): LocaleCode {
  if (typeof navigator === 'undefined') return DEFAULT_LOCALE;

  const browserLang = navigator.language || (navigator as unknown as Record<string, string>).userLanguage;

  // 정확히 일치하는 언어 찾기
  const exactMatch = SUPPORTED_LANGUAGES.find(l => l.code === browserLang);
  if (exactMatch) return exactMatch.code;

  // 언어 코드만으로 찾기 (예: 'zh' -> 'zh-CN')
  const langCode = browserLang.split('-')[0];
  const partialMatch = SUPPORTED_LANGUAGES.find(l => l.code.startsWith(langCode));
  if (partialMatch) return partialMatch.code;

  return DEFAULT_LOCALE;
}

// 저장된 언어 가져오기
export function getSavedLocale(): LocaleCode | null {
  if (typeof localStorage === 'undefined') return null;
  const saved = localStorage.getItem('mykoco-locale');
  if (saved && i18nConfig.supportedLocales.includes(saved as LocaleCode)) {
    return saved as LocaleCode;
  }
  return null;
}

// 언어 저장
export function saveLocale(locale: LocaleCode): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('mykoco-locale', locale);
  }
}

// 현재 언어의 방향 (RTL/LTR)
export function getLocaleDirection(locale: LocaleCode): 'ltr' | 'rtl' {
  const lang = SUPPORTED_LANGUAGES.find(l => l.code === locale);
  return lang?.dir || 'ltr';
}

// 언어 이름 가져오기
export function getLanguageName(locale: LocaleCode, inEnglish = false): string {
  const lang = SUPPORTED_LANGUAGES.find(l => l.code === locale);
  if (!lang) return locale;
  return inEnglish ? lang.englishName : lang.name;
}
