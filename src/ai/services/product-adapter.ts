/**
 * Product → DisplayProduct adapter
 * Bridges server-side Product type with baumannMatchingService's DisplayProduct type
 */

import { Product } from '@/types/product';
import type { DisplayProduct } from '@/services/unifiedProductService';

export function productToDisplayProduct(product: Product): DisplayProduct {
  return {
    barcode: product.id,
    name: product.name,
    koreanName: product.tagline || '',
    brand: product.brand,
    category: product.category,
    price: product.price,
    originalPrice: product.originalPrice,
    imageUrl: product.imageUrl || '',
    images: product.images,
    detailImages: product.detailImages,
    ingredients: (product.ingredients || []).join(', '),
    capacity: product.volume,
    source: 'firestore',
    description: product.description,
    weight: product.weightGrams,
    inStock: product.inStock ?? (product.stockQuantity !== 0),
    stockQuantity: product.stockQuantity,
    status: product.status || 'in_stock',
    productSource: product.source,
    priceRange: product.priceRange,
    keyIngredients: product.keyIngredients,
    features: product.features,
    suitableFor: product.suitableFor,
    tagline: product.tagline,
    howToUse: product.howToUse,
    longDescription: product.longDescription,
    agentEnrichedAt: product.agentEnrichedAt,
    crawlPrices: product.crawlPrices,
    isDisplayed: product.isDisplayed ?? true,
  };
}

export function productsToDisplayProducts(products: Product[]): DisplayProduct[] {
  return products.map(productToDisplayProduct);
}
