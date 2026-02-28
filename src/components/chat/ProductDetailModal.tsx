'use client';

/**
 * ProductDetailModal - Product detail overlay for chat recommendations
 * Shows product info, AI recommendation reason, and add-to-cart
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Product } from '@/types/product';
import { ProductRecommendation } from '@/ai/types/consultation.types';

const DEFAULT_PRODUCT_IMAGE = '/images/product-placeholder.png';

interface ProductDetailModalProps {
  product: Product;
  recommendation?: ProductRecommendation;
  imageUrl?: string;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  recommendation,
  imageUrl,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const [added, setAdded] = useState(false);

  const displayImage = imageUrl || product.imageUrl || DEFAULT_PRODUCT_IMAGE;

  // ESC key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleAddToCart = useCallback(() => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }, [product, quantity, onAddToCart]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Modal Content */}
      <div
        className="relative bg-card w-full sm:w-[560px] sm:max-h-[85vh] max-h-[90vh] rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col shadow-2xl animate-in slide-in-from-bottom sm:slide-in-from-bottom-0 sm:zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-card/90 backdrop-blur flex items-center justify-center shadow-sm hover:bg-card transition-colors"
        >
          <span className="material-symbols-outlined text-foreground text-lg">close</span>
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          {/* Product Image */}
          <div className="w-full aspect-square bg-surface relative overflow-hidden">
            {displayImage !== DEFAULT_PRODUCT_IMAGE ? (
              <img
                src={displayImage}
                alt={product.name}
                className="w-full h-full object-contain p-4"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = DEFAULT_PRODUCT_IMAGE;
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="material-symbols-outlined text-6xl text-border">image</span>
              </div>
            )}

            {/* Brand Badge */}
            {product.brand && (
              <div className="absolute bottom-3 left-3 bg-card/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-foreground shadow-sm">
                {product.brand}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="p-5 space-y-4">
            {/* Name & Price */}
            <div>
              <h2 className="text-lg font-bold text-foreground leading-tight">
                {product.name}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xl font-bold text-foreground">
                  ${product.price.toFixed(2)}
                </span>
                {product.volume && (
                  <span className="text-sm text-muted">/ {product.volume}</span>
                )}
              </div>
            </div>

            {/* AI Recommendation Reason */}
            {recommendation?.reason && (
              <div className="bg-[#f4258c]/5 border border-[#f4258c]/15 rounded-xl p-3">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-base mt-0.5">lightbulb</span>
                  <div>
                    <span className="text-xs font-semibold text-primary">Why we recommend this</span>
                    <p className="text-sm text-foreground mt-0.5 leading-relaxed">
                      {recommendation.reason}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Feature */}
            {recommendation?.feature && (
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-amber-500 text-base mt-0.5">auto_awesome</span>
                <p className="text-sm text-muted leading-relaxed">{recommendation.feature}</p>
              </div>
            )}

            {/* Description */}
            {product.description && (
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Description</h3>
                <p className="text-sm text-muted leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Key Ingredients */}
            {recommendation?.keyIngredients && recommendation.keyIngredients.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="material-symbols-outlined text-primary text-base">science</span>
                  <h3 className="text-sm font-semibold text-foreground">Key Ingredients</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {recommendation.keyIngredients.map((ingredient, idx) => (
                    <span
                      key={idx}
                      className="inline-block bg-surface text-muted text-xs px-2.5 py-1 rounded-full font-medium"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Full Ingredients List */}
            {product.ingredients && product.ingredients.length > 0 && (
              <div>
                <button
                  onClick={() => setShowAllIngredients(!showAllIngredients)}
                  className="flex items-center gap-1 text-sm font-medium text-muted hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-base">
                    {showAllIngredients ? 'expand_less' : 'expand_more'}
                  </span>
                  {showAllIngredients ? 'Hide' : 'Show'} Full Ingredients ({product.ingredients.length})
                </button>
                {showAllIngredients && (
                  <p className="text-xs text-muted mt-2 leading-relaxed bg-background rounded-lg p-3">
                    {product.ingredients.join(', ')}
                  </p>
                )}
              </div>
            )}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">Features</h3>
                <ul className="space-y-1">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted">
                      <span className="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Footer: Quantity + Add to Cart */}
        <div className="border-t border-border bg-card p-4 flex items-center gap-3">
          {/* Quantity Selector */}
          <div className="flex items-center h-11 border border-border rounded-lg bg-background">
            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="px-3 h-full text-muted hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-lg">remove</span>
            </button>
            <span className="w-8 text-center text-foreground font-medium text-sm">{quantity}</span>
            <button
              onClick={() => setQuantity(q => q + 1)}
              className="px-3 h-full text-muted hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-lg">add</span>
            </button>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={added}
            className={`flex-1 h-11 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-primary hover:bg-primary-hover text-white active:scale-[0.98]'
            }`}
          >
            {added ? (
              <>
                <span className="material-symbols-outlined text-lg">check</span>
                Added!
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-lg">shopping_bag</span>
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
