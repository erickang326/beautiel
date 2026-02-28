# MyKoCo - 기술 명세서

## 1. 시스템 아키텍처

### 1.1 전체 구조
```
┌─────────────────────────────────────────────────────────────────┐
│                         Client (Browser)                         │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    React Application                       │  │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐         │  │
│  │  │  Pages  │ │Components│ │  i18n   │ │Services │         │  │
│  │  └─────────┘ └─────────┘ └─────────┘ └─────────┘         │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        External Services                         │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐       │
│  │   Firebase    │  │  Google AI    │  │    PortOne    │       │
│  │  (Firestore)  │  │   (Gemini)    │  │   (Payment)   │       │
│  └───────────────┘  └───────────────┘  └───────────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

### 1.2 기술 스택 상세

| 레이어 | 기술 | 버전 | 용도 |
|--------|------|------|------|
| UI Framework | React | 19.2.0 | 컴포넌트 기반 UI |
| Language | TypeScript | 5.8.2 | 타입 안정성 |
| Styling | Tailwind CSS | CDN | 유틸리티 CSS |
| Build | Vite | 6.2.0 | 빌드 & 개발 서버 |
| Database | Firebase Firestore | 12.7.0 | NoSQL 데이터베이스 |
| AI | Google Gemini | 1.29.0 | 대화형 AI |
| i18n | react-i18next | latest | 다국어 지원 |
| Payment | PortOne MCP | latest | 결제 처리 |

---

## 2. 다국어 시스템 (i18n)

### 2.1 지원 언어

| 언어 | 코드 | 방향 | 폰트 |
|------|------|------|------|
| English | `en` | LTR | Inter, Playfair Display |
| 中文 (简体) | `zh-CN` | LTR | Noto Sans SC |
| 日本語 | `ja` | LTR | Noto Sans JP |
| Français | `fr` | LTR | Inter, Playfair Display |
| Español | `es` | LTR | Inter, Playfair Display |
| العربية | `ar` | **RTL** | Noto Sans Arabic |
| Русский | `ru` | LTR | Inter (Cyrillic) |

### 2.2 폴더 구조
```
locales/
├── en/
│   ├── common.json      # 공통 UI 텍스트
│   ├── products.json    # 제품 관련
│   ├── checkout.json    # 결제 관련
│   └── assistant.json   # AI 상담 관련
├── zh-CN/
│   ├── common.json
│   ├── products.json
│   ├── checkout.json
│   └── assistant.json
├── ja/
│   └── ...
├── fr/
│   └── ...
├── es/
│   └── ...
├── ar/
│   └── ...
└── ru/
    └── ...
```

### 2.3 i18n 설정
```typescript
// i18n/config.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

export const supportedLanguages = [
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'zh-CN', name: '中文', dir: 'ltr' },
  { code: 'ja', name: '日本語', dir: 'ltr' },
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'ru', name: 'Русский', dir: 'ltr' },
];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: supportedLanguages.map(l => l.code),
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;
```

### 2.4 RTL 지원 (아랍어)
```typescript
// hooks/useDirection.ts
import { useTranslation } from 'react-i18next';

export function useDirection() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return {
    isRTL,
    dir: isRTL ? 'rtl' : 'ltr',
  };
}
```

```tsx
// App.tsx
function App() {
  const { dir } = useDirection();

  return (
    <div dir={dir} className={dir === 'rtl' ? 'font-arabic' : ''}>
      {/* ... */}
    </div>
  );
}
```

### 2.5 번역 리소스 예시
```json
// locales/en/common.json
{
  "nav": {
    "home": "Home",
    "products": "Products",
    "about": "About",
    "journal": "Journal",
    "cart": "Cart"
  },
  "hero": {
    "title": "Your K-Beauty Journey Starts Here",
    "subtitle": "AI-powered skincare consultation",
    "cta_shop": "Shop Now",
    "cta_consult": "Get Consultation"
  },
  "footer": {
    "newsletter": "Subscribe to our newsletter",
    "email_placeholder": "Enter your email"
  }
}

// locales/zh-CN/common.json
{
  "nav": {
    "home": "首页",
    "products": "产品",
    "about": "关于我们",
    "journal": "美妆日志",
    "cart": "购物车"
  },
  "hero": {
    "title": "开启你的韩国美妆之旅",
    "subtitle": "AI智能护肤咨询",
    "cta_shop": "立即购买",
    "cta_consult": "获取咨询"
  }
}

// locales/ar/common.json
{
  "nav": {
    "home": "الرئيسية",
    "products": "المنتجات",
    "about": "من نحن",
    "journal": "المجلة",
    "cart": "السلة"
  },
  "hero": {
    "title": "رحلتك في الجمال الكوري تبدأ هنا",
    "subtitle": "استشارات العناية بالبشرة بالذكاء الاصطناعي",
    "cta_shop": "تسوق الآن",
    "cta_consult": "احصل على استشارة"
  }
}
```

### 2.6 컴포넌트에서 사용
```tsx
import { useTranslation } from 'react-i18next';

function Hero() {
  const { t } = useTranslation('common');

  return (
    <section>
      <h1>{t('hero.title')}</h1>
      <p>{t('hero.subtitle')}</p>
      <button>{t('hero.cta_shop')}</button>
    </section>
  );
}
```

---

## 3. 결제 시스템 (PortOne)

### 3.1 PortOne 개요
- **서비스**: PortOne (구 아임포트)
- **연동 방식**: MCP (Merchant Control Panel)
- **통화**: USD 단일
- **지원 PG**: PayPal, Stripe, 기타

### 3.2 결제 흐름
```
┌──────────────────────────────────────────────────────────────────┐
│                        Payment Flow                               │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  1. Cart Summary                                                  │
│     └── 장바구니 확인, 총액 계산 (USD)                            │
│                                                                   │
│  2. Shipping Info                                                 │
│     └── 배송지 입력 (국가별 주소 포맷)                            │
│                                                                   │
│  3. Payment Method                                                │
│     └── 결제 수단 선택 (PayPal, Card 등)                          │
│                                                                   │
│  4. PortOne SDK Call                                              │
│     └── IMP.request_pay() 호출                                    │
│                                                                   │
│  5. Payment Processing                                            │
│     └── PG사에서 결제 처리                                        │
│                                                                   │
│  6. Callback / Webhook                                            │
│     └── 결제 결과 수신                                            │
│                                                                   │
│  7. Order Creation                                                │
│     └── Firestore에 주문 정보 저장                                │
│                                                                   │
│  8. Confirmation                                                  │
│     └── 주문 완료 페이지 + 이메일 발송                            │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

### 3.3 PortOne 설정
```typescript
// services/portoneService.ts

interface PaymentRequest {
  orderId: string;
  amount: number;        // USD
  productName: string;
  buyerName: string;
  buyerEmail: string;
  buyerTel?: string;
  buyerAddr?: string;
}

interface PaymentResponse {
  success: boolean;
  imp_uid?: string;
  merchant_uid?: string;
  error_msg?: string;
}

// PortOne 초기화
declare global {
  interface Window {
    IMP: any;
  }
}

export function initPortOne(merchantId: string) {
  if (window.IMP) {
    window.IMP.init(merchantId);
  }
}

// 결제 요청
export async function requestPayment(
  request: PaymentRequest
): Promise<PaymentResponse> {
  return new Promise((resolve) => {
    window.IMP.request_pay(
      {
        pg: 'paypal',              // 또는 다른 PG
        pay_method: 'card',
        merchant_uid: request.orderId,
        name: request.productName,
        amount: request.amount,
        currency: 'USD',
        buyer_email: request.buyerEmail,
        buyer_name: request.buyerName,
        buyer_tel: request.buyerTel,
        buyer_addr: request.buyerAddr,
      },
      (response: PaymentResponse) => {
        resolve(response);
      }
    );
  });
}

// 결제 검증 (서버 사이드 권장)
export async function verifyPayment(impUid: string): Promise<boolean> {
  // PortOne API를 통한 결제 검증
  // 실제로는 서버에서 처리해야 함
  return true;
}
```

### 3.4 Checkout 컴포넌트
```tsx
// components/Checkout.tsx
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { requestPayment } from '../services/portoneService';

interface CheckoutProps {
  cartItems: Product[];
  total: number;
  onComplete: (orderId: string) => void;
}

function Checkout({ cartItems, total, onComplete }: CheckoutProps) {
  const { t } = useTranslation('checkout');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);

    const orderId = `ORDER_${Date.now()}`;

    const response = await requestPayment({
      orderId,
      amount: total,
      productName: `MyKoCo Order (${cartItems.length} items)`,
      buyerName: formData.name,
      buyerEmail: formData.email,
    });

    if (response.success) {
      // 주문 정보 Firestore에 저장
      await saveOrder(orderId, cartItems, response.imp_uid);
      onComplete(orderId);
    } else {
      alert(response.error_msg);
    }

    setIsProcessing(false);
  };

  return (
    <div>
      <h2>{t('title')}</h2>
      {/* 배송 정보 폼 */}
      {/* 주문 요약 */}
      <div className="total">
        <span>{t('total')}</span>
        <span>${total.toFixed(2)} USD</span>
      </div>
      <button onClick={handlePayment} disabled={isProcessing}>
        {isProcessing ? t('processing') : t('pay_now')}
      </button>
    </div>
  );
}
```

### 3.5 가격 표시 컴포넌트
```tsx
// components/Price.tsx
interface PriceProps {
  amount: number;
  showCurrency?: boolean;
}

function Price({ amount, showCurrency = true }: PriceProps) {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);

  return (
    <span className="price">
      {formatted}
      {showCurrency && <span className="currency-label"> USD</span>}
    </span>
  );
}
```

---

## 4. 데이터 모델

### 4.1 Product (제품) - 다국어 지원
```typescript
interface Product {
  id: string;

  // 기본 정보 (다국어)
  name: LocalizedString;           // { en: "...", zh: "...", ja: "...", ... }
  tagline: LocalizedString;
  description: LocalizedString;
  longDescription?: LocalizedString;
  howToUse?: LocalizedString;

  // 가격 (USD 단일)
  price: number;                   // USD
  originalPrice?: number;          // 정가 (USD)

  // 분류
  category: ProductCategory;
  subcategory?: string;
  brand?: string;

  // 이미지
  imageUrl: string;
  images?: string[];

  // 제품 정보
  features: LocalizedString[];
  ingredients: string[];           // 성분은 영문 표기
  keyIngredients?: LocalizedString[];
  suitableFor: SkinType[];
  volume?: string;

  // 메타
  inStock?: boolean;
  rating?: number;
  reviewCount?: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

// 다국어 문자열 타입
interface LocalizedString {
  en: string;
  'zh-CN'?: string;
  ja?: string;
  fr?: string;
  es?: string;
  ar?: string;
  ru?: string;
}

type ProductCategory =
  | 'Cleanser'
  | 'Toner'
  | 'Serum'
  | 'Moisturizer'
  | 'Sunscreen'
  | 'Mask'
  | 'Eye Care'
  | 'Lip Care';

type SkinType =
  | 'Oily'
  | 'Dry'
  | 'Combination'
  | 'Sensitive'
  | 'Normal'
  | 'All';
```

### 4.2 Order (주문)
```typescript
interface Order {
  id: string;

  // 주문자 정보
  userId?: string;
  buyerName: string;
  buyerEmail: string;
  buyerTel?: string;

  // 배송 정보
  shippingAddress: Address;

  // 주문 상품
  items: OrderItem[];

  // 금액 (USD)
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  currency: 'USD';

  // 결제 정보
  paymentMethod: string;
  impUid?: string;           // PortOne 결제 ID
  merchantUid: string;       // 주문번호

  // 상태
  status: OrderStatus;

  // 언어 (주문 시 사용자 언어)
  locale: string;

  // 타임스탬프
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

interface Address {
  country: string;
  postalCode: string;
  state?: string;
  city: string;
  addressLine1: string;
  addressLine2?: string;
}

interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;             // USD
}

type OrderStatus =
  | 'pending'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';
```

### 4.3 User (사용자)
```typescript
interface User {
  id: string;                    // Firebase Auth UID
  email: string;
  displayName?: string;
  photoURL?: string;

  // 언어 설정
  preferredLocale: string;       // 'en', 'zh-CN', 'ja', etc.

  // 스킨케어 프로필
  skinProfile?: SkinProfile;

  // 위시리스트
  wishlist: string[];            // Product IDs

  // 기본 배송지
  defaultAddress?: Address;

  createdAt: Timestamp;
}

interface SkinProfile {
  skinType: SkinType;
  concerns: string[];
  allergies: string[];
  preferences: string[];
  routineLevel: 'Beginner' | 'Intermediate' | 'Advanced';
}
```

---

## 5. AI 프롬프트 (다국어)

### 5.1 언어별 시스템 프롬프트
```typescript
// services/geminiService.ts

function getSystemPrompt(locale: string, products: Product[]): string {
  const productsList = products
    .map(p => `- ${getLocalizedText(p.name, locale)}: $${p.price}`)
    .join('\n');

  const prompts: Record<string, string> = {
    en: `
You are the Expert AI Skincare Consultant for "MyKoCo",
a K-Beauty shopping platform specializing in Korean cosmetics.

YOUR EXPERTISE:
- Korean 7-step and 10-step skincare routines
- K-Beauty ingredients (Snail Mucin, Centella, Niacinamide, etc.)
- Product recommendations based on skin type and concerns

AVAILABLE PRODUCTS:
${productsList}

RULES:
- Respond in English
- Recommend products from our catalog only
- Keep responses concise
`,

    'zh-CN': `
你是"MyKoCo"的专业AI护肤顾问，
这是一个专注于韩国化妆品的K-Beauty购物平台。

你的专业领域：
- 韩国7步和10步护肤程序
- K-Beauty成分（蜗牛黏液、积雪草、烟酰胺等）
- 根据肤质和皮肤问题推荐产品

可选产品：
${productsList}

规则：
- 用中文回复
- 只推荐我们目录中的产品
- 保持回复简洁
`,

    ja: `
あなたは「MyKoCo」の専門AIスキンケアコンサルタントです。
韓国コスメに特化したK-Beautyショッピングプラットフォームです。

専門分野：
- 韓国式7ステップ、10ステップスキンケアルーティン
- K-Beauty成分（カタツムリムチン、ツボクサ、ナイアシンアミドなど）
- 肌タイプと悩みに基づいた製品推奨

取扱製品：
${productsList}

ルール：
- 日本語で回答
- カタログの製品のみを推奨
- 簡潔な回答を心がける
`,

    ar: `
أنت مستشار العناية بالبشرة الخبير بالذكاء الاصطناعي لـ "MyKoCo"،
منصة تسوق K-Beauty متخصصة في مستحضرات التجميل الكورية.

خبراتك:
- روتين العناية بالبشرة الكوري من 7 و 10 خطوات
- مكونات K-Beauty (موسين الحلزون، السنتيلا، النياسيناميد، إلخ)
- توصيات المنتجات بناءً على نوع البشرة والمخاوف

المنتجات المتاحة:
${productsList}

القواعد:
- الرد بالعربية
- التوصية فقط بمنتجات من كتالوجنا
- الحفاظ على إيجاز الردود
`,
    // ... fr, es, ru 추가
  };

  return prompts[locale] || prompts.en;
}
```

### 5.2 언어 유틸리티
```typescript
// utils/locale.ts

export function getLocalizedText(
  text: LocalizedString | string,
  locale: string
): string {
  if (typeof text === 'string') return text;
  return text[locale as keyof LocalizedString] || text.en || '';
}

export function getCurrentLocale(): string {
  return localStorage.getItem('i18nextLng') || 'en';
}
```

---

## 6. 환경 설정

### 6.1 환경 변수
```bash
# .env.local

# Google Gemini
GEMINI_API_KEY=your_gemini_api_key

# PortOne
VITE_PORTONE_MERCHANT_ID=your_merchant_id
VITE_PORTONE_API_KEY=your_api_key

# Firebase
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 6.2 Vite 설정
```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.GEMINI_API_KEY': JSON.stringify(process.env.GEMINI_API_KEY),
  },
  server: {
    port: 3000,
  },
});
```

---

## 7. 배포

### 7.1 Cloudflare Pages 배포 (권장)

`@opennextjs/cloudflare` 어댑터를 사용하여 Next.js 앱을 Cloudflare Pages에 배포합니다.

```jsonc
// wrangler.jsonc
{
  "name": "myeongdongmart",
  "compatibility_flags": ["nodejs_compat"],
  "pages_build_output_dir": ".open-next/assets",
  "assets": {
    "binding": "ASSETS"
  }
}
```

**배포 명령어:**
```bash
# 로컬 미리보기
npm run preview
# → opennextjs-cloudflare build && opennextjs-cloudflare preview

# 프로덕션 배포
npm run deploy
# → opennextjs-cloudflare build && opennextjs-cloudflare deploy
```

**환경변수 설정:**
Cloudflare 대시보드 > Pages 프로젝트 > Settings > Environment variables에서 설정:
- `GEMINI_API_KEY`
- `PORTONE_MERCHANT_ID`
- 민감한 키는 `NEXT_PUBLIC_` 접두사 없이 서버 사이드 환경변수로 설정

### 7.2 CI/CD
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run deploy
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
```

---

## 8. 테스트 체크리스트

### 8.1 다국어 테스트
- [ ] 모든 7개 언어 전환 테스트
- [ ] RTL 레이아웃 (아랍어) 테스트
- [ ] 폰트 렌더링 확인
- [ ] 번역 누락 확인
- [ ] 날짜/숫자 포맷 확인

### 8.2 결제 테스트
- [ ] PortOne 테스트 환경 결제
- [ ] PayPal 결제 흐름
- [ ] 결제 실패 처리
- [ ] 주문 생성 확인
- [ ] 이메일 발송 확인

### 8.3 반응형 테스트
- [ ] 모바일 (375px)
- [ ] 태블릿 (768px)
- [ ] 데스크톱 (1024px+)
- [ ] RTL 모바일/태블릿

---

*문서 버전: 1.1*
*최종 수정: 2025년 12월*
*변경 이력: 다국어(7개 언어), PortOne 결제, USD 통화 추가*
