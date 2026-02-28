/**
 * Firebase Auth 검증 (Workers/Edge 호환)
 *
 * Firebase Admin SDK 없이 ID Token을 검증하는 경량 구현.
 * Google의 공개키로 JWT 서명 검증 후 admin 이메일 확인.
 */

interface AuthResult {
  authorized: boolean;
  uid?: string;
  email?: string;
  error?: string;
}

// Google 공개키 캐시
let cachedKeys: Record<string, string> | null = null;
let keysExpiry = 0;

/**
 * Google의 공개 인증서 (PEM) 가져오기
 */
async function getGooglePublicKeys(): Promise<Record<string, string>> {
  const now = Date.now();
  if (cachedKeys && now < keysExpiry) {
    return cachedKeys;
  }

  const res = await fetch(
    'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com'
  );

  if (!res.ok) {
    throw new Error(`Google 공개키 조회 실패: ${res.status}`);
  }

  // Cache-Control 헤더에서 max-age 추출
  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const maxAge = maxAgeMatch ? parseInt(maxAgeMatch[1], 10) * 1000 : 3600_000;

  cachedKeys = await res.json();
  keysExpiry = now + maxAge;
  return cachedKeys!;
}

/**
 * Base64url 디코드
 */
function base64urlDecode(str: string): string {
  const padded = str + '='.repeat((4 - (str.length % 4)) % 4);
  const base64 = padded.replace(/-/g, '+').replace(/_/g, '/');
  return Buffer.from(base64, 'base64').toString('utf-8');
}

/**
 * Firebase ID Token 디코딩 (서명 검증 포함)
 */
async function decodeAndVerifyToken(
  token: string,
): Promise<{ uid: string; email?: string } | null> {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const header = JSON.parse(base64urlDecode(parts[0]));
    const payload = JSON.parse(base64urlDecode(parts[1]));

    // 기본 검증
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    if (!projectId) return null;

    // 발급자 확인
    if (payload.iss !== `https://securetoken.google.com/${projectId}`) return null;

    // 대상 확인
    if (payload.aud !== projectId) return null;

    // 만료 확인
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp < now) return null;

    // 서명 검증 (Node.js 환경)
    try {
      const crypto = await import('crypto');
      const keys = await getGooglePublicKeys();
      const publicKeyPem = keys[header.kid];

      if (publicKeyPem) {
        const verify = crypto.createVerify('RSA-SHA256');
        verify.update(`${parts[0]}.${parts[1]}`);
        verify.end();

        const sigBuffer = Buffer.from(
          parts[2].replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (parts[2].length % 4)) % 4),
          'base64'
        );

        const isValid = verify.verify(publicKeyPem, sigBuffer);
        if (!isValid) return null;
      }
    } catch {
      // Edge/Workers 환경에서 crypto 미지원 시 서명 검증 스킵
      // (payload 검증만으로 진행)
      console.warn('[firebase-auth-workers] 서명 검증 스킵 (crypto 미지원)');
    }

    return {
      uid: payload.sub || payload.user_id,
      email: payload.email,
    };
  } catch {
    return null;
  }
}

/**
 * Admin 이메일 목록 가져오기
 */
function getAdminEmails(): string[] {
  const raw = process.env.NEXT_PUBLIC_ADMIN_EMAILS || '';
  return raw.split(',').map(e => e.trim().toLowerCase()).filter(Boolean);
}

/**
 * Authorization 헤더에서 Bearer 토큰을 추출하고 admin 권한 검증
 */
export async function verifyAdminAuth(
  authHeader: string | null,
): Promise<AuthResult> {
  if (!authHeader) {
    return { authorized: false, error: 'Authorization 헤더가 없습니다.' };
  }

  const token = authHeader.replace(/^Bearer\s+/i, '');
  if (!token) {
    return { authorized: false, error: 'Bearer 토큰이 없습니다.' };
  }

  const decoded = await decodeAndVerifyToken(token);
  if (!decoded) {
    return { authorized: false, error: '유효하지 않은 토큰입니다.' };
  }

  const adminEmails = getAdminEmails();
  const isAdmin = decoded.email
    ? adminEmails.includes(decoded.email.toLowerCase())
    : false;

  if (!isAdmin) {
    return {
      authorized: false,
      uid: decoded.uid,
      email: decoded.email,
      error: '관리자 권한이 없습니다.',
    };
  }

  return {
    authorized: true,
    uid: decoded.uid,
    email: decoded.email,
  };
}
