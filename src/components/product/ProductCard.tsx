'use client';

/**
 * Product Card Component - Pink Theme
 * Optimized with React.memo and useCallback
 */

import React, { memo, useCallback } from 'react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  showBadge?: 'bestseller' | 'new' | 'sale' | null;
}

const ProductCard: React.FC<ProductCardProps> = memo(({
  product,
  onClick,
  onAddToCart,
  showBadge = null
}) => {
  const { t } = useTranslation('common');

  const handleAddToCart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
    }
  }, [onAddToCart, product]);

  const handleClick = useCallback(() => {
    onClick(product);
  }, [onClick, product]);

  return (
    <div
      className="group flex flex-col gap-4 cursor-pointer"
      onClick={handleClick}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-card shadow-sm border border-border/50 hover:shadow-md transition-shadow">
        {/* Product Image */}
        {product.imageUrl && !product.imageUrl.includes('placeholder') ? (
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-105"
            style={{ backgroundImage: `url('${product.imageUrl}')` }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-surface">
            <span className="material-symbols-outlined text-6xl text-[#d4a5c0]">photo_camera</span>
          </div>
        )}

        {/* Image Disclaimer - only show for real images */}
        {product.imageUrl && !product.imageUrl.includes('placeholder') && (
          <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[8px] text-center py-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            {t('image_disclaimer')}
          </div>
        )}

        {/* Badge */}
        {showBadge && (
          <div className="absolute top-3 left-3">
            <span
              className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${showBadge === 'bestseller'
                  ? 'bg-primary text-white'
                  : showBadge === 'new'
                    ? 'bg-foreground text-white'
                    : 'bg-red-500 text-white'
                }`}
            >
              {showBadge === 'bestseller'
                ? 'Best Seller'
                : showBadge === 'new'
                  ? 'New'
                  : 'Sale'}
            </span>
          </div>
        )}

        {/* Quick Add Button */}
        {onAddToCart && (
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <button
              onClick={handleAddToCart}
              className="flex size-10 items-center justify-center rounded-full bg-card text-foreground shadow-lg hover:bg-primary hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col gap-1">
        {/* Brand */}
        {product.brand && (
          <span className="text-xs font-bold uppercase tracking-wider text-muted">
            {product.brand}
          </span>
        )}

        {/* Product Name */}
        <h3 className="text-base font-medium leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
          {product.name}
        </h3>

        {/* Price & Rating */}
        <div className="mt-1 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-bold text-primary">
              ${(product.price ?? 0).toFixed(2)}
            </span>
            {product.originalPrice && product.originalPrice > (product.price ?? 0) && (
              <>
                <span className="text-xs text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="text-[10px] bg-red-100 text-red-600 px-1 py-0.5 rounded font-bold">
                  -{Math.round((1 - (product.price ?? 0) / product.originalPrice) * 100)}%
                </span>
              </>
            )}
          </div>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-amber-400">star</span>
              <span className="text-xs font-medium text-muted">
                {product.rating.toFixed(1)}
                {product.reviewCount && ` (${product.reviewCount >= 1000 ? `${(product.reviewCount / 1000).toFixed(1)}k` : product.reviewCount})`}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
