/**
 * 언어 관련 유틸리티
 */

import { LocaleCode } from '@/types/locale';

/**
 * 언어 코드 -> 언어 이름 매핑
 */
export const LANGUAGE_NAMES: Record<LocaleCode, string> = {
  'en': 'English',
  'zh-CN': 'Simplified Chinese (简体中文)',
  'ja': 'Japanese (日本語)',
  'fr': 'French (Français)',
  'es': 'Spanish (Español)',
  'ar': 'Arabic (العربية)',
  'ru': 'Russian (Русский)',
};

/**
 * 언어 코드로 언어 이름 가져오기
 */
export function getLanguageName(locale: LocaleCode): string {
  return LANGUAGE_NAMES[locale] || 'English';
}

/**
 * RTL (오른쪽에서 왼쪽) 언어인지 확인
 */
export function isRTL(locale: LocaleCode): boolean {
  return locale === 'ar';
}

/**
 * 지원 언어 코드 목록
 */
export const SUPPORTED_LOCALES: LocaleCode[] = ['en', 'zh-CN', 'ja', 'fr', 'es', 'ar', 'ru'];
