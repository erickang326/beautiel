/**
 * 다국어 관련 타입 정의
 */

// 지원 언어 코드
export type LocaleCode = 'en' | 'zh-CN' | 'ja' | 'fr' | 'es' | 'ar' | 'ru';

// 다국어 문자열 (영어 필수, 나머지 선택)
export interface LocalizedString {
  en: string;
  'zh-CN'?: string;
  ja?: string;
  fr?: string;
  es?: string;
  ar?: string;
  ru?: string;
}

// 언어 정보
export interface Language {
  code: LocaleCode;
  name: string;           // 해당 언어로 표시 (예: "日本語")
  englishName: string;    // 영어명 (예: "Japanese")
  dir: 'ltr' | 'rtl';     // 텍스트 방향
  flag?: string;          // 국기 이모지 (옵션)
}

// 지원 언어 목록
export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', englishName: 'English', dir: 'ltr', flag: '🇺🇸' },
  { code: 'zh-CN', name: '中文', englishName: 'Chinese', dir: 'ltr', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', englishName: 'Japanese', dir: 'ltr', flag: '🇯🇵' },
  { code: 'fr', name: 'Français', englishName: 'French', dir: 'ltr', flag: '🇫🇷' },
  { code: 'es', name: 'Español', englishName: 'Spanish', dir: 'ltr', flag: '🇪🇸' },
  { code: 'ar', name: 'العربية', englishName: 'Arabic', dir: 'rtl', flag: '🇸🇦' },
  { code: 'ru', name: 'Русский', englishName: 'Russian', dir: 'ltr', flag: '🇷🇺' },
];

// 기본 언어
export const DEFAULT_LOCALE: LocaleCode = 'en';
