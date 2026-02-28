'use client';

/**
 * RoutineRecommendation Component
 * 스킨케어 루틴 추천 UI - 요약 + 단계별 그룹핑
 */

import React, { memo, useMemo } from 'react';
import { Product } from '@/types/product';
import {
  ProductRecommendation,
  RoutineSummary,
  RoutineStep,
  ROUTINE_STEP_INFO,
} from '@/ai/types/consultation.types';
import { findBestMatch } from '@/ai/utils/product-matcher';
import ProductRecommendationCard from './ProductRecommendationCard';

interface RoutineRecommendationProps {
  recommendations: ProductRecommendation[];
  routineSummary?: RoutineSummary;
  products: Product[];
  productImages: Record<string, string>;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

// Group recommendations by routine step
interface GroupedRecommendations {
  step: RoutineStep;
  info: typeof ROUTINE_STEP_INFO[RoutineStep];
  items: {
    recommendation: ProductRecommendation;
    product: Product | null;
  }[];
}

const RoutineRecommendation: React.FC<RoutineRecommendationProps> = memo(({
  recommendations,
  routineSummary,
  products,
  productImages,
  onViewProduct,
  onAddToCart,
}) => {
  // Find product by name (improved matching with scoring)
  const findProduct = (productName: string): Product | null => {
    const match = findBestMatch(productName, products, 0.4);
    return match?.product || null;
  };

  // Group recommendations by routine step, ordered by step order
  const groupedRecommendations = useMemo((): GroupedRecommendations[] => {
    const groups: Map<RoutineStep, GroupedRecommendations> = new Map();

    // Initialize groups in order
    const orderedSteps: RoutineStep[] = ['cleanse', 'tone', 'treat', 'moisturize', 'protect'];

    recommendations.forEach(rec => {
      const step = rec.routineStep;
      const product = findProduct(rec.productName);

      if (!groups.has(step)) {
        groups.set(step, {
          step,
          info: ROUTINE_STEP_INFO[step],
          items: [],
        });
      }

      groups.get(step)!.items.push({ recommendation: rec, product });
    });

    // Sort items within each group (primary first)
    groups.forEach(group => {
      group.items.sort((a, b) => {
        if (a.recommendation.isPrimary && !b.recommendation.isPrimary) return -1;
        if (!a.recommendation.isPrimary && b.recommendation.isPrimary) return 1;
        return 0;
      });
    });

    // Return in step order, filtering out empty groups
    return orderedSteps
      .filter(step => groups.has(step))
      .map(step => groups.get(step)!);
  }, [recommendations, products]);

  // Check if this is a single product recommendation
  const isSingleProduct = recommendations.length === 1;

  return (
    <div className="space-y-4">
      {/* Routine Summary Card */}
      {routineSummary && !isSingleProduct && (
        <div className="bg-gradient-to-r from-[#f4258c]/10 to-surface border border-[#f4258c]/20 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[#f4258c]/20 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary">spa</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-foreground text-base mb-1">
                {routineSummary.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {routineSummary.description}
              </p>
              {routineSummary.targetConcerns && routineSummary.targetConcerns.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {routineSummary.targetConcerns.map((concern, idx) => (
                    <span
                      key={idx}
                      className="inline-block bg-card/60 text-muted text-xs px-2 py-0.5 rounded-full border border-border"
                    >
                      #{concern}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Single Product Mode */}
      {isSingleProduct && recommendations[0] && (
        <div className="space-y-3">
          {(() => {
            const rec = recommendations[0];
            const product = findProduct(rec.productName);
            if (!product) return null;

            return (
              <ProductRecommendationCard
                product={product}
                recommendation={rec}
                imageUrl={productImages[product.id]}
                onViewDetails={onViewProduct}
                onAddToCart={onAddToCart}
                isPrimary={true}
              />
            );
          })()}
        </div>
      )}

      {/* Routine Mode - Grouped by Steps */}
      {!isSingleProduct && groupedRecommendations.map((group) => (
        <div key={group.step} className="space-y-2">
          {/* Step Header */}
          <div className="flex items-center gap-2 py-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              group.info.order === 1 ? 'bg-blue-100' :
              group.info.order === 2 ? 'bg-cyan-100' :
              group.info.order === 3 ? 'bg-purple-100' :
              group.info.order === 4 ? 'bg-pink-100' :
              'bg-amber-100'
            }`}>
              <span className={`material-symbols-outlined text-lg ${
                group.info.order === 1 ? 'text-blue-600' :
                group.info.order === 2 ? 'text-cyan-600' :
                group.info.order === 3 ? 'text-purple-600' :
                group.info.order === 4 ? 'text-pink-600' :
                'text-amber-600'
              }`}>
                {group.info.icon}
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-muted uppercase tracking-wider">
                Step {group.info.order}
              </span>
              <h4 className="font-semibold text-foreground text-sm leading-tight">
                {group.info.label}
              </h4>
            </div>
            <div className="flex-1 border-t border-dashed border-border ml-2" />
          </div>

          {/* Products in this step */}
          <div className="space-y-2 pl-2 border-l-2 border-border ml-4">
            {group.items.map(({ recommendation, product }, idx) => {
              if (!product) {
                return (
                  <div
                    key={idx}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-500"
                  >
                    <span className="material-symbols-outlined text-sm mr-1">warning</span>
                    Product not found: {recommendation.productName}
                  </div>
                );
              }

              return (
                <ProductRecommendationCard
                  key={product.id}
                  product={product}
                  recommendation={recommendation}
                  imageUrl={productImages[product.id]}
                  onViewDetails={onViewProduct}
                  onAddToCart={onAddToCart}
                  isPrimary={recommendation.isPrimary}
                />
              );
            })}
          </div>
        </div>
      ))}

      {/* Empty State */}
      {recommendations.length === 0 && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
          <span className="material-symbols-outlined text-3xl text-gray-300 mb-2">
            inventory_2
          </span>
          <p className="text-sm text-gray-500">No product recommendations available</p>
        </div>
      )}
    </div>
  );
});

RoutineRecommendation.displayName = 'RoutineRecommendation';

export default RoutineRecommendation;
