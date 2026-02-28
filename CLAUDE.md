# CLAUDE.md - Beautiel AI 스킨케어 상담 플랫폼

## 프로젝트 개요

**Beautiel**은 AI 기반 K-Beauty 스킨케어 상담 플랫폼입니다. 회원가입 없이 Baumann 피부타입 퀴즈와 AI 채팅을 통해 개인 맞춤 스킨케어 루틴과 제품 정보를 제공합니다.

### 수익 모델
- Google AdSense (제품 판매 없음, 정보 제공 중심)

### 핵심 기능
1. **AI 스킨케어 상담**: Gemini 기반 K-Beauty 전문 컨설턴트 (Dr. KOCO)
2. **Baumann 16-Type 퀴즈**: 4축 피부타입 분석 (D/O, S/R, P/N, W/T)
3. **My Skin 프로필**: localStorage 기반 피부 정보 관리
4. **다국어 지원**: 7개 언어 (en, zh-CN, ja, fr, es, ar, ru)
5. **다크모드**: next-themes 기반

### myeongdongmart와의 관계
- myeongdongmart에서 클론하여 이커머스 기능 제거
- Firebase Firestore 제품 데이터를 읽기 전용으로 공유
- 같은 .env.local 사용 (Firebase, Gemini API 키)

## 기술 스택

| 영역 | 기술 |
|------|------|
| Frontend | React 19 + TypeScript |
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS 4 (PostCSS) |
| Database | Firebase Firestore (읽기 전용) |
| AI | Google Gemini API (@google/genai) |
| i18n | react-i18next |
| 상태관리 | localStorage + React Context |
| 수익 | Google AdSense |

## 명령어

```bash
npm run dev      # 개발 서버 (localhost:7100)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 (localhost:7100)
npm run lint     # ESLint
```

## 프로젝트 구조

```
src/
├── ai/                    # AI 시스템 (Gemini 연동)
│   ├── config/            # 모델 설정, 성분-고민 맵핑
│   ├── core/              # 채팅 서비스, 함수 호출 핸들러
│   ├── prompts/           # 시스템 프롬프트, 웰컴 메시지
│   ├── services/          # 추천 엔진, 성분 분석
│   └── tools/             # Gemini function calling 정의
├── app/                   # Next.js App Router
│   ├── admin/             # 관리자 (제품 관리, Baumann 설정)
│   ├── api/chat/          # AI 채팅 API
│   ├── chat/              # AI 상담 페이지
│   ├── my-skin/           # 피부 프로필 페이지
│   ├── profile-setup/     # Baumann 퀴즈 페이지
│   ├── help/              # 도움말 페이지
│   └── legal/             # 법률 페이지
├── components/
│   ├── ads/               # AdSense 광고 (AdBanner)
│   ├── chat/              # 채팅 UI 컴포넌트
│   ├── quiz/              # Baumann 퀴즈 컴포넌트
│   ├── layout/            # Navbar, Footer
│   └── theme/             # 다크모드
├── config/                # 앱 설정 (상수, Baumann 데이터)
├── contexts/
│   ├── LocaleContext.tsx   # 언어 설정
│   └── UserPreferencesContext.tsx  # localStorage 피부 프로필
├── services/
│   ├── firebase/          # Firestore (제품 읽기 전용)
│   ├── localChatHistoryService.ts  # localStorage 채팅 기록
│   └── unifiedProductService.ts    # 통합 제품 서비스
└── types/                 # TypeScript 타입 정의
```

## 데이터 저장

### localStorage 키
| 키 | 용도 |
|----|------|
| `beautiel-skin-profile` | Baumann 결과, 피부 고민, 알레르기 |
| `beautiel-chat-history` | 대화 기록 (최근 20개) |
| `mykoco-locale` | 선택된 언어 |

### Firebase Firestore (읽기 전용)
- `products` 컬렉션: K-Beauty 제품 카탈로그
- `baumannRecommendations` 컬렉션: 타입별 추천 데이터

## 핵심 페이지

| 경로 | 설명 |
|------|------|
| `/` | 랜딩 (Hero + How It Works + Why K-Beauty) |
| `/chat` | AI 스킨케어 상담 |
| `/profile-setup` | Baumann 피부타입 퀴즈 |
| `/my-skin` | 내 피부 프로필 (퀴즈 결과 + 루틴) |
| `/admin/products` | 제품 관리 (읽기 + 편집) |
| `/admin/baumann-setup` | Baumann 추천 설정 |

## AI 시스템

### 구조
- **시스템 프롬프트**: `src/ai/prompts/system.prompt.ts` (K-Beauty 전문 컨설턴트)
- **Function Calling**: update_consultation, search_products, recommend_products
- **추천 엔진**: Baumann 기반 1순위, 레거시 스코어링 2순위
- **성분 분석**: 성분-고민 맵핑 (`src/ai/config/ingredient-concern.map.ts`)

### 핵심 규칙
- 제품 추천은 **정보 제공 목적** (구매 유도 X)
- 5단계 루틴: Cleanse → Tone → Treat → Moisturize → Protect
- 사용자 알레르기/비선호 성분 제외
- 카탈로그 내 제품만 추천

## 코딩 컨벤션

- TypeScript strict mode, `any` 사용 금지
- 함수형 컴포넌트 + Hooks
- Tailwind CSS: CSS 변수 기반 클래스 (bg-primary, bg-card, text-foreground 등)
- 다국어 텍스트는 번역 키 사용 (`useTranslation`)
- 커밋: `feat:`, `fix:`, `refactor:`, `style:`, `docs:`, `i18n:`, `chore:`

## 주의사항

- **회원가입 없음**: 모든 사용자 데이터는 localStorage
- **제품 판매 없음**: AI는 정보 제공 목적으로만 추천
- **AdSense ID**: layout.tsx의 `ca-pub-XXXXXXX`는 승인 후 교체 필요
- **포트**: 7100 (myeongdongmart는 7000)
- **.env.local**: myeongdongmart와 동일 (Firebase, Gemini API 키)
