/**
 * 공통 타입 정의
 */

import React from 'react';
import { Product } from './product';
import type {
  ProductRecommendation as AIProductRecommendation,
  RoutineSummary,
} from '@/ai/types/consultation.types';

// 저널 아티클
export interface JournalArticle {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  content: React.ReactNode;
}

// 첨부 이미지 (임시, 전송용 - 저장하지 않음)
export interface AttachedImage {
  id: string;
  file: File;
  previewUrl: string;  // URL.createObjectURL()
  base64: string;      // Gemini API 전송용 (prefix 제거된 순수 base64)
  mimeType: string;    // 'image/jpeg' | 'image/png' | 'image/webp'
}

// 채팅 메시지
export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  hasImage?: boolean;  // 이미지 첨부 여부 (이미지 자체는 저장하지 않음)
  // AI recommendation data (persisted for conversation restoration)
  productRecommendations?: AIProductRecommendation[];
  routineSummary?: RoutineSummary;
}

// AI 제품 추천 (채팅에서 사용)
export interface ProductRecommendation {
  productId: string;
  reason: string;
}

// 채팅 메시지 확장 (제품 추천 포함)
export interface ChatMessageWithProducts extends ChatMessage {
  recommendations?: ProductRecommendation[];
  actions?: ChatAction[];
}

// 채팅 액션 (버튼)
export interface ChatAction {
  type: 'add_to_cart' | 'checkout' | 'view_product' | 'input_address';
  label: string;
  data?: Record<string, unknown>;
}

// 대화 세션 (Firestore 저장용)
export interface Conversation {
  id: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

// 정적 페이지 타입
export type StaticPageType = 'shipping' | 'returns' | 'faq' | 'contact' | 'privacy' | 'terms';

// 카트 아이템 (호환성 유지용 - 카트 기능 제거됨)
export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}
