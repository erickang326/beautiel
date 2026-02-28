/**
 * Firestore REST API 클라이언트
 *
 * Server-side (API Routes, Edge, Cloudflare Workers)에서 Firebase Admin SDK 없이
 * Firestore에 접근하기 위한 REST API 래퍼.
 *
 * Service Account 키로 Google OAuth2 토큰을 발급받아 인증.
 */

// --- Google OAuth2 토큰 ---

interface ServiceAccountKey {
  client_email: string;
  private_key: string;
  token_uri: string;
}

let cachedAccessToken: string | null = null;
let tokenExpiry = 0;

function getServiceAccountKey(): ServiceAccountKey {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!raw) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY 환경변수가 설정되지 않았습니다.');
  }
  return JSON.parse(raw);
}

function getProjectId(): string {
  return process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '';
}

/**
 * Service Account 키로 Google OAuth2 액세스 토큰 발급
 * (JWT → token exchange)
 */
async function getAccessToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  if (cachedAccessToken && now < tokenExpiry - 60) {
    return cachedAccessToken;
  }

  const sa = getServiceAccountKey();

  // JWT 생성 (jose 없이 순수 구현)
  const header = { alg: 'RS256', typ: 'JWT' };
  const payload = {
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: sa.token_uri || 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  };

  const jwt = await signJWT(header, payload, sa.private_key);

  const res = await fetch(sa.token_uri || 'https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`OAuth2 token exchange 실패: ${res.status} ${text}`);
  }

  const data = await res.json();
  cachedAccessToken = data.access_token;
  tokenExpiry = now + (data.expires_in || 3600);
  return cachedAccessToken!;
}

// --- JWT 서명 (Node.js crypto) ---

function base64urlEncode(data: string | Uint8Array): string {
  const buf = typeof data === 'string' ? Buffer.from(data, 'utf-8') : Buffer.from(data);
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function signJWT(
  header: Record<string, string>,
  payload: Record<string, unknown>,
  privateKeyPem: string,
): Promise<string> {
  const crypto = await import('crypto');

  const headerB64 = base64urlEncode(JSON.stringify(header));
  const payloadB64 = base64urlEncode(JSON.stringify(payload));
  const unsigned = `${headerB64}.${payloadB64}`;

  const sign = crypto.createSign('RSA-SHA256');
  sign.update(unsigned);
  sign.end();

  const signature = sign.sign(privateKeyPem);
  const sigB64 = base64urlEncode(signature);

  return `${unsigned}.${sigB64}`;
}

// --- Firestore REST API 헬퍼 ---

const FIRESTORE_BASE = () =>
  `https://firestore.googleapis.com/v1/projects/${getProjectId()}/databases/(default)/documents`;

/**
 * Firestore Value → JS value 변환
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function decodeValue(val: any): any {
  if (val === undefined || val === null) return null;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return val.doubleValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('nullValue' in val) return null;
  if ('timestampValue' in val) return val.timestampValue;
  if ('arrayValue' in val) {
    return (val.arrayValue.values || []).map(decodeValue);
  }
  if ('mapValue' in val) {
    return decodeFields(val.mapValue.fields || {});
  }
  return null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function decodeFields(fields: Record<string, any>): Record<string, any> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result: Record<string, any> = {};
  for (const [key, val] of Object.entries(fields)) {
    result[key] = decodeValue(val);
  }
  return result;
}

/**
 * JS value → Firestore Value 변환
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function encodeValue(val: any): any {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'string') return { stringValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (typeof val === 'boolean') return { booleanValue: val };
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map(encodeValue) } };
  }
  if (typeof val === 'object') {
    return { mapValue: { fields: encodeFields(val) } };
  }
  return { stringValue: String(val) };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function encodeFields(obj: Record<string, any>): Record<string, any> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fields: Record<string, any> = {};
  for (const [key, val] of Object.entries(obj)) {
    if (val !== undefined) {
      fields[key] = encodeValue(val);
    }
  }
  return fields;
}

// --- 공개 API ---

/**
 * products 컬렉션의 모든 문서를 가져옴 (서버사이드용)
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getProductsServerSide(): Promise<any[]> {
  const token = await getAccessToken();
  const base = FIRESTORE_BASE();

  // Firestore REST는 한 번에 최대 ~300개 반환 → pageToken으로 페이지네이션
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allDocs: any[] = [];
  let pageToken: string | undefined;

  do {
    const url = new URL(`${base}/products`);
    url.searchParams.set('pageSize', '300');
    if (pageToken) url.searchParams.set('pageToken', pageToken);

    const res = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Firestore products 조회 실패: ${res.status} ${text}`);
    }

    const data = await res.json();
    const docs = data.documents || [];

    for (const doc of docs) {
      const fields = decodeFields(doc.fields || {});
      // 문서 이름에서 ID 추출: projects/.../documents/products/{id}
      const docPath = doc.name as string;
      const id = docPath.split('/').pop() || '';
      allDocs.push({ id, ...fields });
    }

    pageToken = data.nextPageToken;
  } while (pageToken);

  return allDocs;
}

// --- Baumann Recommendations ---

export interface BaumannRecommendationData {
  recommendations: Record<string, Record<string, Array<{ productId: string; score: number }>>>;
  generatedAt: string;
  productCount: number;
}

/**
 * Firestore에서 Baumann 추천 데이터 로드
 * 경로: config/baumannRecommendations
 */
export async function loadBaumannRecommendations(): Promise<BaumannRecommendationData | null> {
  const token = await getAccessToken();
  const base = FIRESTORE_BASE();

  const res = await fetch(`${base}/config/baumannRecommendations`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 404) return null;

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Baumann recommendations 로드 실패: ${res.status} ${text}`);
  }

  const doc = await res.json();
  const fields = decodeFields(doc.fields || {});

  return {
    recommendations: fields.recommendations || {},
    generatedAt: fields.generatedAt || '',
    productCount: fields.productCount || 0,
  };
}

/**
 * Firestore에 Baumann 추천 데이터 저장
 * 경로: config/baumannRecommendations
 */
export async function saveBaumannRecommendations(data: BaumannRecommendationData): Promise<void> {
  const token = await getAccessToken();
  const base = FIRESTORE_BASE();

  const res = await fetch(`${base}/config/baumannRecommendations`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fields: encodeFields(data),
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Baumann recommendations 저장 실패: ${res.status} ${text}`);
  }
}
