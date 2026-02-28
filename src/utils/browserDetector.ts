/**
 * In-app browser (WebView) detection utility.
 *
 * Google blocks OAuth popups inside WebView browsers (KakaoTalk, Instagram, etc.).
 * Use this to switch between signInWithPopup and signInWithRedirect.
 */

const IN_APP_PATTERNS = [
  /KAKAOTALK/i,
  /Instagram/i,
  /FBAN|FBAV/i,      // Facebook
  /Line\//i,
  /MicroMessenger/i,  // WeChat
  /Twitter/i,
  /Snapchat/i,
  /Telegram/i,
  /Viber/i,
  /QQ/i,
  /Naver\(/i,
  /BAND\//i,
  /Daum/i,
  /SamsungBrowser\/.*CrossApp/i,
];

export function isInAppBrowser(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return IN_APP_PATTERNS.some((p) => p.test(ua));
}
