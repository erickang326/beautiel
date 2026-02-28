'use client';

/**
 * ChatProductCards - Product recommendation cards rendering
 * Supports both legacy format (recommendedProducts) and new format
 * (productRecommendations with routineSummary via RoutineRecommendation)
 */

import React from 'react';
import { Product, CartItem } from '@/types';
import {
  ProductRecommendation,
  RoutineSummary,
} from '@/ai/types/consultation.types';
import RoutineRecommendation from './RoutineRecommendation';

// Default product image placeholder
const DEFAULT_PRODUCT_IMAGE = '/images/product-placeholder.png';

export interface ChatProductCardsProps {
  recommendedProducts: Product[];
  productRecommendations: ProductRecommendation[];
  routineSummary: RoutineSummary | undefined;
  products: Product[];
  productImages: Record<string, string>;
  cartItems: CartItem[];
  cartTotal: number;
  isThinking: boolean;
  isTyping: boolean;
  getImageUrl: (product: Product) => string;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onCheckout: () => void;
}

const ChatProductCards: React.FC<ChatProductCardsProps> = ({
  recommendedProducts,
  productRecommendations,
  routineSummary,
  products,
  productImages,
  cartItems,
  cartTotal,
  isThinking,
  isTyping,
  getImageUrl,
  onViewProduct,
  onAddToCart,
  onCheckout,
}) => {
  return (
    <>
      {/* Product Recommendations - New Format */}
      {productRecommendations.length > 0 && !isThinking && !isTyping && (
        <div className="flex gap-2 md:gap-4 max-w-7xl mx-auto w-full">
          <div className="hidden md:flex w-10 h-10 rounded-full shrink-0 bg-[#f4258c]/15 items-center justify-center mt-1">
            <span className="material-symbols-outlined text-primary text-[20px]">smart_toy</span>
          </div>
          <div className="flex flex-col gap-3 w-full md:max-w-5xl min-w-0">
            <RoutineRecommendation
              recommendations={productRecommendations}
              routineSummary={routineSummary}
              products={products}
              productImages={productImages}
              onViewProduct={onViewProduct}
              onAddToCart={onAddToCart}
            />
          </div>
        </div>
      )}

      {/* Legacy Product Cards - Fallback when no productRecommendations */}
      {recommendedProducts.length > 0 && productRecommendations.length === 0 && !isThinking && !isTyping && (
        <div className="flex gap-2 md:gap-4 max-w-7xl mx-auto w-full">
          <div className="hidden md:flex w-10 h-10 rounded-full shrink-0 bg-[#f4258c]/15 items-center justify-center mt-1">
            <span className="material-symbols-outlined text-primary text-[20px]">smart_toy</span>
          </div>
          <div className="flex flex-col gap-3 w-full md:max-w-5xl min-w-0">
            {recommendedProducts.map((product) => {
              const isInfoOnly = product.status === 'info_only';

              return (
                <div
                  key={product.id}
                  className={`bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row cursor-pointer ${
                    isInfoOnly ? 'border-muted/30' : 'border-border'
                  }`}
                  onClick={() => onViewProduct(product)}
                >
                  <div className="w-full sm:w-36 h-36 sm:h-auto bg-surface shrink-0 relative overflow-hidden">
                    {getImageUrl(product) !== DEFAULT_PRODUCT_IMAGE ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={getImageUrl(product)}
                        alt={product.name}
                        className="w-full h-full object-cover"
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
                    {isInfoOnly && (
                      <div className="absolute top-2 left-2 bg-muted/90 text-white text-[10px] px-2 py-0.5 rounded-full font-medium">
                        Info Only
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold text-foreground text-base line-clamp-1">{product.name}</h4>
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide shrink-0 ml-2 bg-surface text-primary">
                          Recommended
                        </span>
                      </div>
                      <p className="text-sm text-muted mt-1 line-clamp-2">{product.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-lg font-bold text-foreground">${product.price.toFixed(2)}</span>
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewProduct(product);
                          }}
                          className="text-primary hover:bg-[#f4258c]/10 border border-[#f4258c]/30 hover:border-primary px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                        >
                          Details
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart(product);
                          }}
                          className="bg-primary hover:bg-primary-hover text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Checkout Button - show when cart has items */}
      {cartItems.length > 0 && !isThinking && !isTyping && (
        <div className="flex gap-2 md:gap-4 max-w-7xl mx-auto w-full">
          <div className="hidden md:flex w-10 h-10 shrink-0" />
          <div className="w-full md:max-w-5xl">
            <button
              onClick={onCheckout}
              className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white py-3 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">shopping_bag</span>
              <span>Proceed to Checkout</span>
              <span className="w-1 h-1 bg-current rounded-full mx-1 opacity-50"></span>
              <span className="font-bold">${cartTotal.toFixed(2)}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default React.memo(ChatProductCards);
