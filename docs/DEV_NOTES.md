# 개발 노트 - MyeongdongMart

## 2024-12-26 세션

### 완료된 작업

#### 1. Admin 권한 시스템 구현
- `services/adminService.ts` 생성
  - 환경변수 `VITE_ADMIN_EMAILS`로 관리자 이메일 설정
  - Firestore `admins` 컬렉션으로 동적 관리자 추가/제거
- `contexts/AuthContext.tsx` 수정
  - `isAdmin` 상태 추가
  - 로그인 시 자동 관리자 권한 확인
- `App.tsx` 수정
  - 비관리자 → 관리자 페이지 접근 시 홈으로 리다이렉트
  - Footer/MyPage에서 관리자만 Management 버튼 표시

#### 2. Google Sheets 연동 (B2C 제품 데이터)
- `services/googleSheetsService.ts` 생성
  - 클라이언트 사이드에서 Google Sheets API 호출
  - 시트는 "링크가 있는 모든 사용자에게 공개" 설정 필요

**컬럼 구조 (B2B/B2C 통합):**
| 열 | 필드 | 용도 |
|---|---|---|
| A | barcode | 제품 식별자 |
| B | koreanName | 한글명 |
| C | englishName | 영문명 |
| D | capacity | 용량 |
| E | retailPriceKRW | 소비자가 (KRW) |
| F | supplyRate | 공급률 |
| G | wholesalePriceKRW | 도매가 (KRW) |
| H | boxQuantity | 박스 수량 |
| I | retailPriceUSD | 소비자가 (USD) |
| J | wholesalePriceUSD | 도매가 (USD) - B2B |
| **K** | **sellingPriceUSD** | **판매가 (USD) - B2C** |
| **L** | **ingredients** | **전성분 - AI 분석용** |
| M | brand | 브랜드명 |
| **N** | **category** | **제품 유형 (드롭다운)** |

**제품 카테고리 (N열 드롭다운):**
| 코드 | 한글 | 영문 | 스킨케어 단계 |
|------|------|------|---------------|
| cleanser | 클렌저 | Cleanser | 1단계 (Cleanse) |
| toner | 토너/스킨 | Toner/Skin | 2단계 (Tone) |
| essence | 에센스 | Essence | 3단계 (Treat) |
| serum | 세럼 | Serum | 3단계 (Treat) |
| ampoule | 앰플 | Ampoule | 3단계 (Treat) |
| emulsion | 에멀젼/로션 | Emulsion/Lotion | 4단계 |
| cream | 크림 | Cream | 4단계 (Moisturize) |
| sunscreen | 선크림 | Sunscreen | 5단계 (Protect) |
| mask | 마스크팩 | Mask Pack | 특별 케어 |
| eye | 아이케어 | Eye Care | 특별 케어 |
| lip | 립케어 | Lip Care | 특별 케어 |
| mist | 미스트 | Mist | 특별 케어 |
| oil | 오일 | Oil | 특별 케어 |
| other | 기타 | Other | - |

> 카테고리는 제품명에서 자동 감지됩니다. 드롭다운으로 수동 수정 가능.

#### 3. Google Image Search + Firestore 캐싱
- `services/productImageService.ts` 생성
  - Google Custom Search API로 제품 이미지 검색
  - 검색 순서: 바코드 → 제품명
  - Firestore `productImages` 컬렉션에 캐싱
  - 관리자가 수동으로 이미지 URL 수정 가능

#### 4. ProductManagement 페이지 개선
- `components/ProductManagement.tsx` 전면 개편
  - 탭 UI: "Product List (Google Sheets)" / "Add Product Manually"
  - 제품별 이미지 검색 버튼
  - 이미지 수정 모달 (연필 아이콘)
  - B2C 판매가 강조 표시
  - 전성분 미리보기

#### 5. B2C Product Importer (Apps Script)
- `scripts/B2C_ProductImporter.gs` 생성
- B2B 브랜드 시트들에서 제품 검색 → B2C 시트 자동 생성
- **배치 처리 지원**: 키워드가 많아도 5개씩 나눠서 처리 (6분 타임아웃 방지)

**메뉴 구조:**
| 메뉴 | 기능 |
|------|------|
| ▶️ Import Products (Batch) | 배치 처리 시작 (처음부터) |
| ⏭️ Continue Batch | 이어서 처리 (중단된 곳부터) |
| 🔄 Reset & Start Over | 배치 상태 초기화 |
| 📊 Batch Status | 현재 진행 상황 확인 |
| Search Single Product | 단일 제품 검색 (다이얼로그) |
| Initialize Sheets | 시트 구조 초기화 |
| Setup Category Dropdown | N열 카테고리 드롭다운 설정 |
| Clear Output | Products 시트 클리어 |
| 🔧 Test Connection | 브랜드 연결 상태 확인 |

**사용법:**
1. B2C용 구글시트 생성
2. 확장 프로그램 > Apps Script에 코드 붙여넣기
3. 메뉴: 🛒 B2C Importer > Initialize Sheets
4. Config 시트에 브랜드명 + 시트URL 입력
5. Input 시트에 검색할 제품명 입력
6. **메뉴: 🛒 B2C Importer > ▶️ Import Products (Batch)**
7. 완료 알림 나올 때까지 **⏭️ Continue Batch** 반복 실행
8. (선택) Setup Category Dropdown - 기존 시트에 드롭다운 추가

**배치 설정 (CONFIG에서 조절 가능):**
```javascript
BRAND_BATCH_SIZE: 5  // 한 번에 처리할 브랜드 수
```

**최적화 포인트:**
- 브랜드 단위로 배치 처리 (키워드가 아닌 브랜드 기준)
- 브랜드당 시트 데이터 1번만 읽기 (모든 키워드를 메모리에서 검색)
- Products 시트에 누적 저장 (중복 바코드 자동 제외)

**판매가 계산 공식:**
```
판매가(USD) = (소비자가KRW / 1300) × ((공급률 + 20) / 100)
```

#### 6. 기타 수정사항
- `.gitignore`: reference/ 폴더, serviceAccountKey.json 등 민감 파일 제외
- `tsconfig.json`: reference 폴더 exclude
- `CartContext.tsx`: CartItem 타입 re-export 추가

---

### 환경 변수 (.env.local)

```env
# Firebase
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

# Google Gemini API
VITE_GEMINI_API_KEY=

# Admin
VITE_ADMIN_EMAILS=admin@example.com

# Google APIs
VITE_GOOGLE_API_KEY=
VITE_GOOGLE_IMAGE_SEARCH_CSE_ID=
VITE_GOOGLE_SHEETS_SPREADSHEET_ID=
```

---

### 다음 작업 예정
- [ ] B2C 제품 목록 페이지 UI 구현
- [ ] AI 챗봇에 전성분 기반 피부 분석 연동
- [ ] 장바구니 → 결제 플로우 완성
- [ ] PortOne 결제 연동

---

### 참고 링크
- [Google Cloud Console](https://console.cloud.google.com/)
- [Programmable Search Engine](https://programmablesearchengine.google.com/)
- [Google Sheets API](https://developers.google.com/sheets/api)
