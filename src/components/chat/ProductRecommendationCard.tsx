'use client';

/**
 * ProductRecommendationCard Component
 * AI 추천 제품 카드 - 주요성분, 특징, 추천이유 포함
 */

import React, { memo, useState, useCallback } from 'react';
import { Product } from '@/types/product';
import { ProductRecommendation } from '@/ai/types/consultation.types';

// Default product image
const DEFAULT_PRODUCT_IMAGE = '/images/product-placeholder.png';

interface ProductRecommendationCardProps {
  product: Product;
  recommendation: ProductRecommendation;
  imageUrl?: string;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isPrimary?: boolean;
}

const ProductRecommendationCard: React.FC<ProductRecommendationCardProps> = memo(({
  product,
  recommendation,
  imageUrl,
  onViewDetails,
  onAddToCart,
  isPrimary = false,
}) => {
  const [added, setAdded] = useState(false);
  const displayImage = imageUrl || product.imageUrl || DEFAULT_PRODUCT_IMAGE;

  const handleAddToCart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }, [product, onAddToCart]);

  return (
    <div
      className={`bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer ${
        isPrimary
          ? 'border-[#f4258c]/40 ring-1 ring-[#f4258c]/20'
          : 'border-border'
      }`}
      onClick={() => onViewDetails(product)}
    >
      <div className="flex flex-col sm:flex-row">
        {/* Product Image */}
        <div className="w-full h-48 sm:w-32 sm:h-auto bg-surface shrink-0 relative overflow-hidden">
          {displayImage !== DEFAULT_PRODUCT_IMAGE ? (
            <img
              src={displayImage}
              alt={product.name}
              className="w-full h-full object-contain sm:object-cover p-2 sm:p-0"
              onError={(e) => {
                (e.target as HTMLImageElement).src = DEFAULT_PRODUCT_IMAGE;
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl text-border">
                image
              </span>
            </div>
          )}

          {/* Primary Badge */}
          {isPrimary && (
            <div className="absolute top-2 left-2 bg-primary text-white text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">star</span>
              TOP PICK
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4 flex flex-col flex-1 min-w-0">
          {/* Header: Name & Price */}
          <div className="flex justify-between items-start gap-2 mb-2">
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-foreground text-sm line-clamp-1">
                {product.name}
              </h4>
              {product.volume && (
                <span className="text-xs text-muted">{product.volume}</span>
              )}
            </div>
            <span className="text-base font-bold text-foreground shrink-0">
              ${product.price.toFixed(2)}
            </span>
          </div>

          {/* Key Ingredients */}
          {recommendation.keyIngredients && recommendation.keyIngredients.length > 0 && (
            <div className="mb-2">
              <div className="flex items-center gap-1 mb-1">
                <span className="material-symbols-outlined text-primary text-sm">science</span>
                <span className="text-xs font-medium text-muted">Key Ingredients</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {recommendation.keyIngredients.map((ingredient, idx) => (
                  <span
                    key={idx}
                    className="inline-block bg-surface text-muted text-xs px-2 py-0.5 rounded-full"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Feature */}
          {recommendation.feature && (
            <div className="mb-2">
              <div className="flex items-start gap-1.5">
                <span className="material-symbols-outlined text-amber-500 text-sm mt-0.5">auto_awesome</span>
                <span className="text-xs text-muted leading-relaxed">
                  {recommendation.feature}
                </span>
              </div>
            </div>
          )}

          {/* Recommendation Reason */}
          {recommendation.reason && (
            <div className="bg-[#f4258c]/5 border border-[#f4258c]/10 rounded-lg p-2 mb-3">
              <div className="flex items-start gap-1.5">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5">lightbulb</span>
                <span className="text-xs text-foreground leading-relaxed">
                  {recommendation.reason}
                </span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-auto pt-2 flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(product);
              }}
              className="flex-1 text-primary hover:bg-[#f4258c]/10 border border-[#f4258c]/30 hover:border-primary px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">visibility</span>
              Details
            </button>
            <button
              onClick={handleAddToCart}
              disabled={added}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1 ${
                added
                  ? 'bg-green-500 text-white border border-green-500'
                  : 'bg-primary hover:bg-primary-hover text-white border border-primary'
              }`}
            >
              <span className="material-symbols-outlined text-sm">
                {added ? 'check' : 'add_shopping_cart'}
              </span>
              {added ? 'Added!' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

ProductRecommendationCard.displayName = 'ProductRecommendationCard';

export default ProductRecommendationCard;
