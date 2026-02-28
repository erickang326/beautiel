'use client';

/**
 * Product Detail Component - Pink Theme
 */

import React, { useState } from 'react';
import { Product } from '@/types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onWishlist?: (product: Product) => void;
  relatedProducts?: Product[];
  onProductClick?: (product: Product) => void;
}

type TabType = 'description' | 'howToUse' | 'ingredients' | 'reviews';

const ProductDetail: React.FC<ProductDetailProps> = ({
  product,
  onBack,
  onAddToCart,
  onWishlist,
  relatedProducts = [],
  onProductClick
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('30ml');
  const [activeTab, setActiveTab] = useState<TabType>('description');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const productImages = [
    product.imageUrl,
    product.imageUrl,
    product.imageUrl,
    product.imageUrl,
  ];

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    if (onWishlist) {
      onWishlist(product);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const originalPrice = product.price * 1.25;
  const discountPercent = Math.round((1 - product.price / originalPrice) * 100);

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumbs */}
      <div className="px-4 md:px-8 xl:px-40 py-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <button onClick={onBack} className="hover:text-primary transition-colors">Home</button>
          <span className="material-symbols-outlined text-[12px]">chevron_right</span>
          <button className="hover:text-primary transition-colors">{product.category}</button>
          <span className="material-symbols-outlined text-[12px]">chevron_right</span>
          <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="px-4 md:px-8 xl:px-40 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column: Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative w-full aspect-[4/5] bg-card rounded-xl overflow-hidden shadow-sm group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${productImages[selectedImageIndex]}')` }}
              />
              <div className="absolute top-4 left-4 bg-card/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-foreground shadow-sm">
                Best Seller
              </div>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative w-20 aspect-square rounded-lg overflow-hidden transition-all ${
                    selectedImageIndex === index
                      ? 'ring-2 ring-primary ring-offset-2'
                      : 'border border-border hover:opacity-80'
                  }`}
                >
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url('${img}')` }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Product Info */}
          <div className="flex flex-col h-full">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                {product.brand && (
                  <span className="text-sm font-semibold tracking-widest uppercase text-muted hover:text-primary transition-colors cursor-pointer">
                    {product.brand}
                  </span>
                )}
                <div className="flex items-center gap-1.5 px-3 py-1 bg-[#f4258c]/10 rounded-full border border-[#f4258c]/20">
                  <span className="material-symbols-outlined text-primary text-[16px]">verified</span>
                  <span className="text-xs font-semibold text-primary">AI Recommended</span>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-3">
                {product.name}
              </h1>

              {product.rating && (
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[20px]">
                        {i < Math.floor(product.rating!) ? 'star' : i < product.rating! ? 'star_half' : 'star_outline'}
                      </span>
                    ))}
                  </div>
                  <span className="text-sm font-medium text-muted underline decoration-border underline-offset-4 cursor-pointer hover:text-primary">
                    {product.rating.toFixed(1)} ({product.reviewCount || 0} Reviews)
                  </span>
                </div>
              )}

              <div className="flex items-end gap-3 mb-6">
                <span className="text-3xl font-bold text-foreground">${product.price.toFixed(2)}</span>
                <span className="text-lg text-muted line-through mb-1">${originalPrice.toFixed(2)}</span>
                <span className="text-sm font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded mb-1.5">
                  -{discountPercent}%
                </span>
              </div>

              <p className="text-muted leading-relaxed text-base mb-6">
                {product.description}
              </p>
            </div>

            <hr className="border-border mb-8" />

            <div className="space-y-6 mb-8">
              <div>
                <span className="block text-sm font-medium text-foreground mb-3">Size</span>
                <div className="flex flex-wrap gap-3">
                  {['30ml', '50ml'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded font-medium text-sm transition-all ${
                        selectedSize === size
                          ? 'border-2 border-primary bg-[#f4258c]/5 text-primary'
                          : 'border border-border text-muted hover:border-muted'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center h-12 border border-border rounded-lg bg-card">
                  <button
                    onClick={decreaseQuantity}
                    className="px-4 h-full text-muted hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[20px]">remove</span>
                  </button>
                  <span className="w-10 h-full flex items-center justify-center text-foreground font-medium">
                    {quantity}
                  </span>
                  <button
                    onClick={increaseQuantity}
                    className="px-4 h-full text-muted hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[20px]">add</span>
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 h-12 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
                >
                  <span className="material-symbols-outlined">shopping_bag</span>
                  Add to Cart
                </button>

                <button
                  onClick={handleWishlist}
                  className={`size-12 rounded-lg border flex items-center justify-center transition-colors ${
                    isWishlisted
                      ? 'border-red-200 bg-red-50 text-red-500'
                      : 'border-border text-muted hover:text-red-500 hover:border-red-200 hover:bg-red-50'
                  }`}
                >
                  <span className="material-symbols-outlined">
                    {isWishlisted ? 'favorite' : 'favorite_border'}
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-auto">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-surface">
                <span className="material-symbols-outlined text-muted">local_shipping</span>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-foreground">Free Shipping</span>
                  <span className="text-[10px] text-muted">On orders over $50</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-surface">
                <span className="material-symbols-outlined text-muted">verified_user</span>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-foreground">Authentic Guarantee</span>
                  <span className="text-[10px] text-muted">Sourced directly from Korea</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs Section */}
      <div className="mt-16 border-t border-border bg-card">
        <div className="px-4 md:px-8 xl:px-40">
          <div className="flex gap-8 border-b border-border overflow-x-auto">
            {[
              { key: 'description', label: 'Description' },
              { key: 'howToUse', label: 'How to Use' },
              { key: 'ingredients', label: 'Ingredients' },
              { key: 'reviews', label: `Reviews (${product.reviewCount || 0})` },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as TabType)}
                className={`py-4 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.key
                    ? 'border-primary text-primary font-semibold'
                    : 'border-transparent text-muted hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-12 max-w-4xl">
            {activeTab === 'description' && (
              <>
                <h3 className="text-2xl font-bold text-foreground mb-4">Product Details</h3>
                <p className="text-muted leading-7 mb-6">
                  {product.longDescription || product.description}
                </p>
              </>
            )}

            {activeTab === 'howToUse' && (
              <>
                <h3 className="text-2xl font-bold text-foreground mb-4">How to Use</h3>
                <p className="text-muted leading-7">
                  {product.howToUse || 'After cleansing and toning, apply to face and gently pat until absorbed.'}
                </p>
              </>
            )}

            {activeTab === 'ingredients' && (
              <>
                <h3 className="text-2xl font-bold text-foreground mb-4">Full Ingredients</h3>
                <p className="text-muted leading-7 text-sm">
                  {product.ingredients?.join(', ') || 'No ingredients listed'}
                </p>
              </>
            )}

            {activeTab === 'reviews' && (
              <>
                <h3 className="text-2xl font-bold text-foreground mb-4">Customer Reviews</h3>
                <p className="text-muted">Reviews will be displayed here...</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
