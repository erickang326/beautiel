/**
 * Chat API Route
 *
 * Server-side endpoint for Gemini AI chat.
 * Keeps GEMINI_API_KEY on the server - never exposed to client.
 */

import { NextRequest, NextResponse } from 'next/server';
import { sendMessageToGeminiAgent } from '@/ai/core/chat.service';
import { ChatHistoryItem } from '@/ai/core/gemini.client';
import { Product } from '@/types/product';
import { LocaleCode } from '@/types/locale';
import { ConsultationState } from '@/types/consultation';
import { AttachedImage } from '@/types';
import { getProductsServerSide } from '@/lib/firestore-rest';

// Server-side product cache (reuse across requests within same worker instance)
let cachedProducts: Product[] | null = null;
let cacheTimestamp = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function getCachedProducts(): Promise<Product[]> {
  const now = Date.now();
  if (!cachedProducts || now - cacheTimestamp > CACHE_TTL) {
    const rawDocs = await getProductsServerSide();
    cachedProducts = rawDocs as unknown as Product[];
    cacheTimestamp = now;
    // Note: Baumann recommendations are loaded from Firestore on-demand
    // Admin must run /admin/baumann-setup to generate them
  }
  return cachedProducts;
}

interface ChatRequest {
  history: ChatHistoryItem[];
  userMessage: string;
  products?: Product[]; // Optional: client can still send for backward compat
  locale?: LocaleCode;
  consultationState?: ConsultationState;
  images?: AttachedImage[];
  enableJudge?: boolean;
}

export async function POST(req: NextRequest) {
  try {
    const body: ChatRequest = await req.json();
    const {
      history,
      userMessage,
      locale = 'en',
      consultationState,
      images,
      enableJudge = true,
    } = body;

    if (!userMessage || userMessage.trim().length === 0) {
      return NextResponse.json(
        { error: 'userMessage is required' },
        { status: 400 }
      );
    }

    // Load products server-side instead of receiving from client
    const products = await getCachedProducts();

    const result = await sendMessageToGeminiAgent(
      history || [],
      userMessage,
      products,
      locale,
      consultationState,
      images,
      enableJudge,
    );

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Chat API error:', message);
    return NextResponse.json(
      {
        error: 'Internal server error',
        ...(process.env.NODE_ENV === 'development' && { detail: message }),
      },
      { status: 500 }
    );
  }
}
