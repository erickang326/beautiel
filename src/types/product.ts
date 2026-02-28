/**
 * 제품 관련 타입 정의
 */

// 제품 카테고리 (세분화)
export type ProductCategory =
  // 스킨케어
  | 'Cleanser'      // 클렌저/폼
  | 'Toner'         // 토너/스킨
  | 'Emulsion'      // 에멀젼/로션
  | 'Serum'         // 세럼
  | 'Ampoule'       // 앰플
  | 'Essence'       // 에센스
  | 'Moisturizer'   // 모이스처라이저
  | 'Cream'         // 크림
  | 'Sunscreen'     // 선크림/선케어
  | 'Mask'          // 마스크팩
  | 'Eye Care'      // 아이케어
  | 'Lip Care'      // 립케어
  | 'Mist'          // 미스트
  | 'Peeling'       // 필링/스크럽
  // 헤어케어
  | 'Shampoo'       // 샴푸
  | 'Conditioner'   // 컨디셔너/린스
  | 'Hair Treatment'// 헤어 트리트먼트
  | 'Hair Styling'  // 헤어 스타일링
  // 바디케어
  | 'Body Wash'     // 바디워시
  | 'Body Lotion'   // 바디로션
  | 'Hand Cream'    // 핸드크림
  | 'Body Scrub'    // 바디스크럽
  // 메이크업
  | 'Foundation'    // 파운데이션/베이스
  | 'Lipstick'      // 립스틱/립틴트
  | 'Eye Makeup'    // 아이 메이크업
  | 'Blush'         // 블러셔/하이라이터
  | 'Primer'        // 프라이머
  // 기기/도구
  | 'Beauty Device' // 뷰티 디바이스
  | 'Tools'         // 도구/브러시
  // 기타
  | 'Accessory'     // 악세서리
  | 'Mens Care'     // 남성용
  | 'Baby Care'     // 아기용
  | 'Other';        // 기타

// 피부 타입
export type SkinType =
  | 'Oily'
  | 'Dry'
  | 'Combination'
  | 'Sensitive'
  | 'Normal'
  | 'All';

// 제품 상태 (재고/정보)
export type ProductStatus =
  | 'in_stock'    // 재고 있음 - 판매 가능
  | 'info_only'   // 정보만 - 추천은 하지만 판매 불가
  | 'pending';    // 대기 중 - 데이터 수집 필요

// 제품 데이터 소스
export type ProductSource =
  | 'sheets'      // Google Sheets (실제 재고)
  | 'agent'       // AI Agent가 생성
  | 'manual'      // 수동 입력
  | 'crawled';    // 외부 사이트에서 크롤링

// 제품 (기존 호환 + 확장)
export interface Product {
  id: string;

  // 기본 정보 (영어로 저장, AI가 번역)
  name: string;
  tagline: string;
  description: string;
  longDescription?: string;

  // 가격 (USD)
  price: number;
  originalPrice?: number;       // 정가 (할인 전)

  // 분류
  category: ProductCategory;
  subcategory?: string;
  brand?: string;

  // 이미지
  imageUrl: string;
  images?: string[];            // 추가 이미지
  detailImages?: string[];      // 상세페이지 이미지 (body_html에서 추출)

  // 제품 정보
  features: string[];
  ingredients: string[];        // 전성분 (영문)
  keyIngredients?: string[];    // 핵심 성분
  suitableFor: string[];        // 적합 피부 타입 (예: 'Oily', 'Dry', 'Sensitive')
  axisCompatibility?: import('./baumann').AxisCompatibility; // Baumann axis-level compatibility score
  volume?: string;              // 용량 (예: "50ml")
  weightGrams?: number;         // 무게 (g) - 배송비 계산용
  howToUse?: string;            // 사용법

  // 재고/상태
  inStock?: boolean;
  stockQuantity?: number;

  // 평점
  rating?: number;
  reviewCount?: number;

  // Product Pool 관련 (신규)
  status?: ProductStatus;           // 'in_stock' | 'info_only' | 'pending' (기본: 'in_stock')
  source?: ProductSource;           // 데이터 출처 (기본: 'sheets')
  priceRange?: {                    // INFO_ONLY용 참고 가격대
    min: number;
    max: number;
  };
  recommendationReason?: string;    // AI 추천 이유
  lastSyncedAt?: Date;              // 재고 동기화 시점
  agentEnrichedAt?: Date;           // Agent 보강 시점
  isDisplayed?: boolean;            // 스토어프론트 노출 여부 (기본: true)

  // Crawled price comparison
  crawlPrices?: CrawlPriceMap;

  // 메타
  createdAt?: Date;
  updatedAt?: Date;
}

// Per-source crawled price data
export interface CrawlPriceEntry {
  price: number;
  originalPrice?: number;
  currency: string;
  url?: string;
  confidence?: number;
}

// Map of source IDs to their price data
export interface CrawlPriceMap {
  jolse?: CrawlPriceEntry;
  beautyboxkorea?: CrawlPriceEntry;
  smkoreabeauty?: CrawlPriceEntry;
  bestkoreanskincare?: CrawlPriceEntry;
  sokoglam?: CrawlPriceEntry;
  peachandlily?: CrawlPriceEntry;
  crawledAt?: string;
}

// 제품 등록용 (ID 제외)
export type ProductInput = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;

// 제품 필터
export interface ProductFilter {
  category?: ProductCategory;
  skinType?: SkinType;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  searchQuery?: string;
}
