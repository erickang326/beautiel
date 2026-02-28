'use client';

/**
 * BaumannRoutineDisplay Component
 * Shows the matched 5-step K-Beauty routine for a Baumann skin type.
 * Displayed after quiz completion with dynamically matched products.
 */

import React from 'react';
import type { BaumannRoutine, RoutineStep } from '@/config/baumann-routines';

interface BaumannRoutineDisplayProps {
  routine: BaumannRoutine | null;
  isLoading: boolean;
  onProductClick?: (productId: string) => void;
}

const BaumannRoutineDisplay: React.FC<BaumannRoutineDisplayProps> = ({
  routine,
  isLoading,
  onProductClick,
}) => {
  if (isLoading) {
    return (
      <div className="mt-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-primary animate-spin">progress_activity</span>
          <span className="text-sm font-medium text-muted">
            Building your personalized routine...
          </span>
        </div>
        {/* Skeleton */}
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="bg-surface/30 rounded-xl p-4 animate-pulse">
              <div className="h-4 bg-border/50 rounded w-24 mb-3" />
              <div className="flex gap-3">
                <div className="h-16 w-16 bg-border/50 rounded-lg" />
                <div className="h-16 w-16 bg-border/50 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!routine) return null;

  const filledSteps = routine.steps.filter(s => s.products.length > 0);

  if (filledSteps.length === 0) {
    return (
      <div className="mt-6 bg-surface/30 rounded-xl p-5 text-center">
        <span className="material-symbols-outlined text-muted text-3xl mb-2">inventory_2</span>
        <p className="text-sm text-muted">
          No matching products found yet. Products will be matched as the catalog grows.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined text-primary text-xl">auto_awesome</span>
        <h3 className="text-base font-bold text-foreground">
          Your {routine.baumannType} Routine
        </h3>
      </div>

      {/* Steps */}
      <div className="space-y-3">
        {routine.steps.map((routineStep, idx) => (
          <StepCard
            key={routineStep.step.id}
            routineStep={routineStep}
            stepNumber={idx + 1}
            onProductClick={onProductClick}
          />
        ))}
      </div>

      {/* Footer note */}
      <p className="text-xs text-muted mt-4 text-center">
        Matched from {routine.baumannType} skin type analysis. Ask our AI consultant to swap any product.
      </p>
    </div>
  );
};

// ── Step Card ──

interface StepCardProps {
  routineStep: RoutineStep;
  stepNumber: number;
  onProductClick?: (productId: string) => void;
}

const StepCard: React.FC<StepCardProps> = ({ routineStep, stepNumber, onProductClick }) => {
  const { step, products } = routineStep;
  const isEmpty = products.length === 0;

  return (
    <div className={`rounded-xl border-2 ${isEmpty ? 'border-dashed border-border/60 bg-card/50' : 'border-border bg-card'} overflow-hidden`}>
      {/* Step header */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-surface/30 border-b border-border/50">
        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-primary text-white text-xs font-bold">
          {stepNumber}
        </span>
        <span className="material-symbols-outlined text-primary text-lg">{step.icon}</span>
        <span className="text-sm font-semibold text-foreground">{step.label}</span>
      </div>

      {/* Products */}
      {isEmpty ? (
        <div className="px-4 py-3 text-center">
          <span className="text-xs text-muted/60">
            No {step.label.toLowerCase()} products matched yet
          </span>
        </div>
      ) : (
        <div className="px-4 py-3">
          <div className="flex gap-3">
            {products.map((product, pIdx) => (
              <ProductCard
                key={product.productId}
                product={product}
                rank={pIdx + 1}
                onClick={onProductClick}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ── Product Card ──

interface ProductCardProps {
  product: {
    productId: string;
    productName: string;
    brand: string;
    price: number;
    imageUrl: string;
    score: number;
    isPartnerProduct: boolean;
  };
  rank: number;
  onClick?: (productId: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, rank, onClick }) => {
  const hasImage = product.imageUrl && !product.imageUrl.includes('placeholder');

  return (
    <button
      onClick={() => onClick?.(product.productId)}
      className="flex-1 min-w-0 rounded-lg border border-border/70 hover:border-[#f4258c]/50 hover:shadow-sm transition-all p-2 text-left bg-card"
    >
      {/* Image */}
      <div className="relative w-full aspect-square rounded-md overflow-hidden bg-surface/30 mb-2">
        {hasImage ? (
          <img
            src={product.imageUrl}
            alt={product.productName}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="material-symbols-outlined text-border text-2xl">image</span>
          </div>
        )}

        {/* Partner badge */}
        {product.isPartnerProduct && (
          <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-primary text-white text-[9px] font-bold">
            Partner
          </span>
        )}

        {/* Rank badge */}
        <span className="absolute top-1 right-1 h-5 w-5 rounded-full bg-card/90 text-primary text-[10px] font-bold flex items-center justify-center shadow-sm">
          #{rank}
        </span>
      </div>

      {/* Info */}
      <p className="text-[10px] text-muted truncate">{product.brand}</p>
      <p className="text-xs font-medium text-foreground line-clamp-2 leading-tight min-h-[2rem]">
        {product.productName}
      </p>
      <p className="text-xs font-bold text-primary mt-1">
        {product.price > 0 ? `$${product.price.toFixed(2)}` : '—'}
      </p>
    </button>
  );
};

export default BaumannRoutineDisplay;
