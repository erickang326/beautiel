import { getProducts } from '@/services/firebase/productService';
import { ProductStatus, ProductSource, CrawlPriceMap } from '@/types/product';

// 인메모리 캐시 (5분 TTL)
const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedProducts: DisplayProduct[] | null = null;
let cacheTimestamp = 0;

export interface DisplayProduct {
    barcode: string;
    name: string;
    koreanName: string;
    brand?: string;
    category?: string;
    price: number;
    originalPrice?: number;
    imageUrl: string;
    images?: string[];
    detailImages?: string[];
    ingredients?: string;
    capacity?: string;
    source: 'sheet' | 'firestore';
    description?: string;
    weight?: number;
    inStock?: boolean;
    stockQuantity?: number;
    // Product Pool 관련 필드
    status: ProductStatus;
    productSource?: ProductSource;
    priceRange?: { min: number; max: number };
    recommendationReason?: string;
    // AI 보강 필드
    keyIngredients?: string[];
    features?: string[];
    suitableFor?: string[];
    tagline?: string;
    howToUse?: string;
    longDescription?: string;
    agentEnrichedAt?: Date;
    crawlPrices?: CrawlPriceMap;
    isDisplayed: boolean;
    // 크롤링 원본 정보
    sourceUrl?: string;
    crawlSourceId?: string;
}

/**
 * Get unified products from Firestore.
 */
export async function getUnifiedProducts(skipCache = false): Promise<DisplayProduct[]> {
    // 캐시가 유효하면 즉시 반환
    const now = Date.now();
    if (!skipCache && cachedProducts && (now - cacheTimestamp) < CACHE_TTL_MS) {
        return cachedProducts;
    }

    const firestoreProducts = await getProducts();

    const productMap = new Map<string, DisplayProduct>();

    // Firestore 제품을 DisplayProduct로 변환
    firestoreProducts.forEach(p => {
        const productStatus = p.status || 'in_stock';

        const displayProduct: DisplayProduct = {
            barcode: p.id,
            name: p.name || `${p.brand || ''} Product`.trim(),
            koreanName: p.tagline || '',
            brand: p.brand,
            category: p.category,
            price: p.price,
            originalPrice: p.originalPrice,
            imageUrl: p.imageUrl || '/images/product-placeholder.png',
            images: p.images,
            detailImages: (p as any)?.detailImages,
            ingredients: p.ingredients?.join(', '),
            capacity: p.volume || '',
            source: 'firestore',
            description: p.description,
            weight: p.weightGrams || 0,
            inStock: productStatus === 'in_stock',
            stockQuantity: p.stockQuantity,
            status: productStatus,
            productSource: p.source || 'agent',
            priceRange: p.priceRange,
            recommendationReason: p.recommendationReason,
            keyIngredients: p.keyIngredients,
            features: p.features,
            suitableFor: p.suitableFor,
            tagline: p.tagline,
            howToUse: p.howToUse,
            longDescription: p.longDescription,
            agentEnrichedAt: p.agentEnrichedAt,
            crawlPrices: (p as any)?.crawlPrices,
            isDisplayed: p.isDisplayed !== undefined ? !!p.isDisplayed : true,
            sourceUrl: (p as any)?.sourceUrl || (p as any)?.crawledFrom,
            crawlSourceId: (p as any)?.sourceId || (p as any)?.crawledSource,
        };
        productMap.set(p.id, displayProduct);
    });

    const result = Array.from(productMap.values());

    // 캐시 저장
    cachedProducts = result;
    cacheTimestamp = Date.now();

    return result;
}

/**
 * Get a single product by ID (Barcode) from unified source
 */
export async function getUnifiedProductById(id: string): Promise<DisplayProduct | null> {
    const products = await getUnifiedProducts();
    return products.find(p => p.barcode === id) || null;
}

/**
 * Get products filtered by status
 */
export async function getProductsByStatus(status: ProductStatus): Promise<DisplayProduct[]> {
    const products = await getUnifiedProducts();
    return products.filter(p => p.status === status);
}

/**
 * Get only in-stock products (for shopping/checkout)
 */
export async function getInStockProducts(): Promise<DisplayProduct[]> {
    return getProductsByStatus('in_stock');
}

/**
 * Get info-only products (for recommendations without purchase)
 */
export async function getInfoOnlyProducts(): Promise<DisplayProduct[]> {
    return getProductsByStatus('info_only');
}

/**
 * Get only displayed products (for storefront + AI assistant)
 */
export async function getDisplayedProducts(): Promise<DisplayProduct[]> {
    const products = await getUnifiedProducts();
    return products.filter(p => p.isDisplayed);
}

/**
 * Get product statistics
 */
export async function getProductStats(): Promise<{
    total: number;
    inStock: number;
    infoOnly: number;
    pending: number;
}> {
    const products = await getUnifiedProducts();

    return {
        total: products.length,
        inStock: products.filter(p => p.status === 'in_stock').length,
        infoOnly: products.filter(p => p.status === 'info_only').length,
        pending: products.filter(p => p.status === 'pending').length,
    };
}
