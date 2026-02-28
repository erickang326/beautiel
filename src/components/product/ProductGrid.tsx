'use client';

/**
 * Product Grid Component - Pink Theme
 * Optimized with useCallback and useMemo
 */

import React, { useState, useMemo, useCallback, memo } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import ProductCard from './ProductCard';

const categories = ['All', 'Skincare', 'Makeup', 'Masks', 'Sun Care'];

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  onProductClick: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

const ProductCardSkeleton = () => (
  <div className="flex flex-col gap-4 animate-pulse">
    <div className="aspect-[3/4] w-full rounded-2xl bg-surface" />
    <div className="flex flex-col gap-2">
      <div className="h-3 w-16 rounded bg-border" />
      <div className="h-4 w-3/4 rounded bg-border" />
      <div className="h-5 w-20 rounded bg-border mt-1" />
    </div>
  </div>
);

const ProductGrid: React.FC<ProductGridProps> = memo(({
  products,
  isLoading = false,
  onProductClick,
  onAddToCart
}) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    let result = products;

    if (activeCategory !== 'All') {
      const categoryMap: Record<string, string[]> = {
        'Skincare': ['Cleanser', 'Toner', 'Serum', 'Moisturizer', 'Essence'],
        'Makeup': ['Lip Care', 'Eye Care'],
        'Masks': ['Mask'],
        'Sun Care': ['Sunscreen'],
      };

      const matchingCategories = categoryMap[activeCategory] || [activeCategory];
      result = products.filter(p => matchingCategories.includes(p.category));
    }

    // Sort by rating (desc) then reviewCount (desc) for bestseller determination
    return [...result].sort((a, b) => {
      const ratingA = a.rating ?? 0;
      const ratingB = b.rating ?? 0;
      if (ratingB !== ratingA) return ratingB - ratingA;
      return (b.reviewCount ?? 0) - (a.reviewCount ?? 0);
    });
  }, [activeCategory, products]);

  // Find the bestseller (highest rated product with reviews)
  const bestsellerId = useMemo(() => {
    const topProduct = filteredProducts.find(p => p.rating && p.rating > 0 && p.reviewCount && p.reviewCount > 0);
    return topProduct?.id ?? null;
  }, [filteredProducts]);

  const getBadge = useCallback((product: Product): 'bestseller' | 'new' | null => {
    if (product.id === bestsellerId) return 'bestseller';
    return null;
  }, [bestsellerId]);

  const handleCategoryChange = useCallback((cat: string) => {
    setActiveCategory(cat);
  }, []);

  return (
    <section id="products" className="flex flex-col items-center py-16 lg:py-24 px-4">
      <div className="w-full max-w-[1080px] flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Trending Now
            </h2>
            <p className="text-muted">
              The most viral products in Gangnam this week.
            </p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${activeCategory === cat
                  ? 'bg-primary text-white shadow-lg shadow-[#f4258c]/25'
                  : 'bg-card border border-border text-foreground hover:border-primary hover:text-primary'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 px-4">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={onProductClick}
                onAddToCart={onAddToCart}
                showBadge={getBadge(product)}
              />
            ))
          )}
        </div>

        <div className="flex justify-center mt-6">
          <Link
            href="/shop"
            className="flex items-center gap-2 px-8 py-3 rounded-full border border-border bg-transparent text-sm font-bold text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            View All Collections
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  );
});

ProductGrid.displayName = 'ProductGrid';

export default ProductGrid;
