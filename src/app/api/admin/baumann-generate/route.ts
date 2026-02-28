/**
 * Admin: Generate & Store Baumann Recommendations
 *
 * POST /api/admin/baumann-generate
 *   → Loads all products, runs baumannMatchingService for 16 types,
 *     saves ranked product IDs to Firestore config/baumannRecommendations
 *
 * GET /api/admin/baumann-generate
 *   → Returns current saved recommendation metadata
 */

import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuth } from '@/lib/firebase-auth-workers';
import { getProductsServerSide, saveBaumannRecommendations, loadBaumannRecommendations } from '@/lib/firestore-rest';
import { Product } from '@/types/product';
import { ALL_BAUMANN_TYPES } from '@/types/baumann';
import type { BaumannSkinType } from '@/types/baumann';
import { matchProductsToRoutine } from '@/services/baumannMatchingService';
import { productsToDisplayProducts } from '@/ai/services/product-adapter';
import type { RoutineStepId } from '@/config/baumann-routines';

const PRODUCTS_PER_STEP = 5;

export async function POST(req: NextRequest) {
  try {
    const authResult = await verifyAdminAuth(req.headers.get('Authorization'));
    if (!authResult.authorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.log('[Baumann Generate] Loading products from Firestore...');
    const rawDocs = await getProductsServerSide();
    const products = rawDocs as unknown as Product[];

    console.log(`[Baumann Generate] ${products.length} products loaded. Computing 16 types...`);
    const displayProducts = productsToDisplayProducts(products);

    const recommendations: Record<string, Record<string, Array<{ productId: string; score: number }>>> = {};

    for (const type of ALL_BAUMANN_TYPES) {
      const routine = matchProductsToRoutine(type, displayProducts, PRODUCTS_PER_STEP);
      recommendations[type] = {};

      for (const routineStep of routine.steps) {
        const stepId: RoutineStepId = routineStep.step.id;
        recommendations[type][stepId] = routineStep.products.map(p => ({
          productId: p.productId,
          score: p.score,
        }));
      }
    }

    const data = {
      recommendations,
      generatedAt: new Date().toISOString(),
      productCount: products.length,
    };

    console.log('[Baumann Generate] Saving to Firestore...');
    await saveBaumannRecommendations(data);

    // Summary stats
    const totalSlots = ALL_BAUMANN_TYPES.length * 5;
    const filledSlots = ALL_BAUMANN_TYPES.reduce((sum, type) => {
      return sum + Object.values(recommendations[type]).filter(arr => arr.length > 0).length;
    }, 0);

    console.log(`[Baumann Generate] Done. ${filledSlots}/${totalSlots} step slots filled.`);

    return NextResponse.json({
      success: true,
      generatedAt: data.generatedAt,
      productCount: products.length,
      typesGenerated: ALL_BAUMANN_TYPES.length,
      filledSlots,
      totalSlots,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[Baumann Generate] Error:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const authResult = await verifyAdminAuth(req.headers.get('Authorization'));
    if (!authResult.authorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await loadBaumannRecommendations();
    if (!data) {
      return NextResponse.json({ generated: false, message: 'No recommendations generated yet.' });
    }

    // Count filled slots
    const filledSlots = (ALL_BAUMANN_TYPES as BaumannSkinType[]).reduce((sum, type) => {
      const typeRecs = data.recommendations[type];
      if (!typeRecs) return sum;
      return sum + Object.values(typeRecs).filter(arr => arr.length > 0).length;
    }, 0);

    const base = {
      generated: true,
      generatedAt: data.generatedAt,
      productCount: data.productCount,
      filledSlots,
      totalSlots: ALL_BAUMANN_TYPES.length * 5,
    };

    // If ?details=true, enrich with product info for preview
    const showDetails = req.nextUrl.searchParams.get('details') === 'true';
    if (!showDetails) {
      return NextResponse.json(base);
    }

    const rawDocs = await getProductsServerSide();
    const products = rawDocs as unknown as Product[];
    const productMap = new Map(
      products.map(p => [p.id, {
        name: p.name,
        brand: p.brand || '',
        price: p.price,
        category: p.category,
        imageUrl: p.imageUrl || '',
      }])
    );

    type PreviewEntry = {
      productId: string; score: number;
      name: string; brand: string; price: number; category: string; imageUrl: string;
    };
    const preview: Record<string, Record<string, PreviewEntry[]>> = {};

    for (const [type, steps] of Object.entries(data.recommendations)) {
      preview[type] = {};
      for (const [stepId, recs] of Object.entries(steps as Record<string, Array<{ productId: string; score: number }>>)) {
        preview[type][stepId] = recs.map(rec => {
          const p = productMap.get(rec.productId);
          return {
            productId: rec.productId,
            score: rec.score,
            name: p?.name || '(제품 없음)',
            brand: p?.brand || '',
            price: p?.price || 0,
            category: p?.category || '',
            imageUrl: p?.imageUrl || '',
          };
        });
      }
    }

    return NextResponse.json({ ...base, preview });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
