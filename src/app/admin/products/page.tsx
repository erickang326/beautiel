'use client';

/**
 * Admin Products Management Page
 * 상품 목록 조회 및 데이터 상태 확인
 */

import { useState, useEffect } from 'react';
import { getUnifiedProducts, DisplayProduct } from '@/services/unifiedProductService';
import { saveProduct } from '@/services/firebase/productService';
import { saveProductIngredients } from '@/services/firebase/productIngredientService';
import type { CrawlPriceMap, CrawlPriceEntry } from '@/types/product';

import ProductsStatsCards from '@/components/admin/products/ProductsStatsCards';
import ProductsFilterBar from '@/components/admin/products/ProductsFilterBar';
import BatchActionBar from '@/components/admin/products/BatchActionBar';
import ProductsTable from '@/components/admin/products/ProductsTable';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<DisplayProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showMissingOnly, setShowMissingOnly] = useState(false);
  const [filterDisplay, setFilterDisplay] = useState<'all' | 'displayed' | 'hidden'>('all');
  const [enrichingProducts, setEnrichingProducts] = useState<Set<string>>(new Set());
  const [enrichmentResults, setEnrichmentResults] = useState<Record<string, { success: boolean; enriched: string[]; errors: string[] }>>({});
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set());
  const [isBatchEnriching, setIsBatchEnriching] = useState(false);
  const [isBatchCollecting, setIsBatchCollecting] = useState(false);
  const [isBatchEnrichingIngredients, setIsBatchEnrichingIngredients] = useState(false);
  const [collectProgress, setCollectProgress] = useState({ current: 0, total: 0 });
  const [collectingProducts, setCollectingProducts] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const data = await getUnifiedProducts();
      setProducts(data);
    } catch (error: unknown) {
      console.error('Error loading products:', error);
    }
    setIsLoading(false);
  };

  // Select all / deselect all
  const handleSelectAll = () => {
    if (selectedProducts.size === filteredProducts.length) {
      setSelectedProducts(new Set());
    } else {
      setSelectedProducts(new Set(filteredProducts.map(p => p.barcode)));
    }
  };

  // Select only incomplete products (<100%)
  const handleSelectIncomplete = () => {
    const incompleteProducts = filteredProducts.filter(p => {
      const completeness = getProductCompleteness(p);
      return completeness.percent < 100;
    });
    setSelectedProducts(new Set(incompleteProducts.map(p => p.barcode)));
  };

  // Individual select
  const handleSelectProduct = (barcode: string) => {
    setSelectedProducts(prev => {
      const next = new Set(prev);
      if (next.has(barcode)) {
        next.delete(barcode);
      } else {
        next.add(barcode);
      }
      return next;
    });
  };

  // Batch AI enrich (placeholder - productPoolAgent removed)
  const handleBatchEnrich = async () => {
    if (selectedProducts.size === 0) return;
    setIsBatchEnriching(true);
    // AI enrichment service removed - placeholder for future implementation
    console.warn('AI enrichment service not available');
    setIsBatchEnriching(false);
    setSelectedProducts(new Set());
  };

  // Individual quick collect (info + images)
  const handleQuickCollect = async (product: DisplayProduct) => {
    setCollectingProducts(prev => new Set(prev).add(product.barcode));

    try {
      let collectedData: Record<string, unknown> = {};
      let crawlSuccess = false;

      // Step 1: Try K-Beauty site crawling first
      try {
        const crawlResponse = await fetch('/api/product-crawl-search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'search',
            productName: product.name,
            koreanName: product.koreanName,
            barcode: product.barcode,
            brand: product.brand,
          }),
        });

        if (crawlResponse.ok) {
          const crawlResult = await crawlResponse.json();
          if (crawlResult.success && crawlResult.match && crawlResult.match.confidence >= 0.6) {
            const raw = crawlResult.match.rawProduct;
            if (raw.ingredients?.length > 0) collectedData.ingredients = raw.ingredients;
            if (raw.images?.length > 0) collectedData.imageUrl = raw.images[0];
            if (raw.images?.length > 0) collectedData.images = raw.images;
            if (raw.description) collectedData.description = raw.description;
            if (raw.brand) collectedData.brand = raw.brand;
            if (raw.volume) collectedData.capacity = raw.volume;
            if (raw.price > 0) collectedData.price = Math.round(raw.price * 100) / 100;
            if (raw.weightGrams > 0) collectedData.weightGrams = raw.weightGrams;
            if (raw.originalPrice > 0) collectedData.originalPrice = Math.round(raw.originalPrice * 100) / 100;
            if (raw.detailImages?.length > 0) collectedData.detailImages = raw.detailImages;
            collectedData.crawledFrom = raw.sourceUrl;
            collectedData.crawledSource = crawlResult.match.source;
            crawlSuccess = true;
            console.log(`[AutoCollect] Crawled from ${crawlResult.match.source} (confidence: ${crawlResult.match.confidence})`);
          }

          // Collect all prices from all matched sources
          if (crawlResult.allPrices?.length > 0) {
            const crawlPrices: CrawlPriceMap = { crawledAt: new Date().toISOString() };
            for (const p of crawlResult.allPrices as Array<{ sourceId: string; price: number; originalPrice?: number | null; currency: string; url: string; confidence: number }>) {
              const entry: Record<string, number | string> = {
                price: p.price,
                currency: p.currency,
                url: p.url,
                confidence: p.confidence,
              };
              if (p.originalPrice != null) entry.originalPrice = p.originalPrice;

              if (p.sourceId === 'jolse') crawlPrices.jolse = entry as unknown as CrawlPriceEntry;
              else if (p.sourceId === 'beautyboxkorea') crawlPrices.beautyboxkorea = entry as unknown as CrawlPriceEntry;
              else if (p.sourceId === 'smkoreabeauty') crawlPrices.smkoreabeauty = entry as unknown as CrawlPriceEntry;
              else if (p.sourceId === 'bestkoreanskincare') crawlPrices.bestkoreanskincare = entry as unknown as CrawlPriceEntry;
              else if (p.sourceId === 'sokoglam') crawlPrices.sokoglam = entry as unknown as CrawlPriceEntry;
              else if (p.sourceId === 'peachandlily') crawlPrices.peachandlily = entry as unknown as CrawlPriceEntry;
            }
            collectedData.crawlPrices = crawlPrices;
            console.log(`[AutoCollect] Collected prices from ${crawlResult.allPrices.length} sources`);
          }
        }
      } catch (crawlError) {
        console.warn(`[AutoCollect] Crawl search failed, falling back to AI:`, crawlError);
      }

      // Step 2: Fall back to Google Search + AI for missing fields
      const needsMoreInfo = !crawlSuccess ||
        !(collectedData.ingredients as string[] | undefined)?.length ||
        !collectedData.description;

      if (needsMoreInfo) {
        try {
          const infoResponse = await fetch('/api/product-info-search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'fill-missing',
              productName: product.name,
              koreanName: product.koreanName,
              barcode: product.barcode,
              brand: product.brand,
              existingData: {
                description: collectedData.description || product.description,
                ingredients: collectedData.ingredients || product.ingredients?.split(',').map((i: string) => i.trim()),
                category: product.category,
                imageUrl: collectedData.imageUrl || product.imageUrl,
              },
            }),
          });

          if (infoResponse.ok) {
            const infoResult = await infoResponse.json();
            if (infoResult.success && infoResult.data) {
              const aiData = infoResult.data;
              if (!(collectedData.ingredients as string[] | undefined)?.length && aiData.ingredients?.length) {
                collectedData.ingredients = aiData.ingredients;
              }
              if (!collectedData.description && aiData.description) {
                collectedData.description = aiData.description;
              }
              if (!collectedData.brand && aiData.brand) {
                collectedData.brand = aiData.brand;
              }
              if (aiData.keyIngredients) collectedData.keyIngredients = aiData.keyIngredients;
              if (aiData.features) collectedData.features = aiData.features;
              if (aiData.suitableFor) collectedData.suitableFor = aiData.suitableFor;
              if (aiData.howToUse) collectedData.howToUse = aiData.howToUse;
            }
          }
        } catch (infoError) {
          console.warn('[AutoCollect] Info search failed:', infoError);
        }
      }

      // Step 3: Image search fallback
      const needsImage = !collectedData.imageUrl &&
        (!product.imageUrl ||
          product.imageUrl.includes('placeholder') ||
          product.imageUrl.includes('undefined'));

      if (needsImage) {
        try {
          const imageResponse = await fetch('/api/image-search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              productName: product.koreanName || product.name,
              barcode: product.barcode,
              brand: product.brand,
            }),
          });

          if (imageResponse.ok) {
            const imageResult = await imageResponse.json();
            if (imageResult.results?.length > 0) {
              collectedData.imageUrl = imageResult.results[0].imageUrl;
            }
          }
        } catch (imgError) {
          console.warn('[AutoCollect] Image search failed:', imgError);
        }
      }

      // Step 4: Save collected data to Firebase
      if (Object.keys(collectedData).length > 0) {
        await saveProduct(product.barcode, collectedData);
        console.log(`[AutoCollect] Saved data for ${product.barcode}`);
      }

      await loadProducts();
    } catch (error) {
      console.error(`Failed to collect info for ${product.barcode}:`, error);
    } finally {
      setCollectingProducts(prev => {
        const next = new Set(prev);
        next.delete(product.barcode);
        return next;
      });
    }
  };

  // Batch auto-collect
  const handleBatchCollect = async () => {
    if (selectedProducts.size === 0) return;

    setIsBatchCollecting(true);
    const productsToCollect = Array.from(selectedProducts);
    setCollectProgress({ current: 0, total: productsToCollect.length });

    for (let i = 0; i < productsToCollect.length; i++) {
      const productId = productsToCollect[i];
      const product = products.find(p => p.barcode === productId);
      if (!product) continue;

      await handleQuickCollect(product);
      setCollectProgress({ current: i + 1, total: productsToCollect.length });
    }

    setIsBatchCollecting(false);
    setCollectProgress({ current: 0, total: 0 });
    setSelectedProducts(new Set());
    await loadProducts();
  };

  // AI enrich handler (placeholder)
  const handleEnrichProduct = async (productId: string) => {
    setEnrichingProducts(prev => new Set(prev).add(productId));
    try {
      // productPoolAgent removed - placeholder
      console.warn('AI enrich not available');
      setEnrichmentResults(prev => ({
        ...prev,
        [productId]: { success: false, enriched: [], errors: ['AI enrichment service not available'] }
      }));
    } finally {
      setEnrichingProducts(prev => {
        const next = new Set(prev);
        next.delete(productId);
        return next;
      });
    }
  };

  // Display toggle
  const handleToggleDisplay = async (product: DisplayProduct) => {
    const newValue = !product.isDisplayed;
    try {
      await saveProduct(product.barcode, { isDisplayed: newValue });
      setProducts(prev => prev.map(p =>
        p.barcode === product.barcode ? { ...p, isDisplayed: newValue } : p
      ));
    } catch (error) {
      console.error('Failed to toggle display:', error);
    }
  };

  // Batch display change
  const handleBatchSetDisplay = async (displayed: boolean) => {
    const barcodes = Array.from(selectedProducts);
    for (const barcode of barcodes) {
      try {
        await saveProduct(barcode, { isDisplayed: displayed });
      } catch (error) {
        console.error(`Failed to set display for ${barcode}:`, error);
      }
    }
    setProducts(prev => prev.map(p =>
      selectedProducts.has(p.barcode) ? { ...p, isDisplayed: displayed } : p
    ));
    setSelectedProducts(new Set());
  };

  // Batch enrich ingredients from crawl sources
  const handleBatchEnrichIngredients = async () => {
    if (selectedProducts.size === 0) return;

    setIsBatchEnrichingIngredients(true);
    const allSelected = Array.from(selectedProducts);
    const toEnrich = allSelected
      .map(id => products.find(p => p.barcode === id))
      .filter((p): p is DisplayProduct => !!p && (!p.ingredients || p.ingredients.length === 0));

    if (toEnrich.length === 0) {
      alert('All selected products already have ingredients.');
      setIsBatchEnrichingIngredients(false);
      return;
    }

    setCollectProgress({ current: 0, total: toEnrich.length });
    const BATCH_SIZE = 20;
    let enrichedCount = 0;

    for (let i = 0; i < toEnrich.length; i += BATCH_SIZE) {
      const batch = toEnrich.slice(i, i + BATCH_SIZE);

      try {
        const response = await fetch('/api/catalog-builder', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            action: 'enrich-ingredients',
            products: batch.map(p => ({
              id: p.barcode,
              name: p.name,
              sourceUrl: p.sourceUrl,
              sourceId: p.crawlSourceId,
              ingredients: [],
            })),
          }),
        });

        const data = await response.json();
        if (data.success && data.products) {
          for (const enriched of data.products) {
            if (enriched.ingredients && enriched.ingredients.length > 0) {
              const ingredientsStr = enriched.ingredients.join(', ');
              await saveProduct(enriched.id, { ingredients: enriched.ingredients });
              try {
                await saveProductIngredients(enriched.id, {
                  productName: enriched.name,
                  ingredients: ingredientsStr,
                  source: 'search',
                  status: 'pending',
                  confidence: 'medium',
                  searchAttempted: true,
                });
              } catch { /* non-critical */ }

              setProducts(prev => prev.map(p =>
                p.barcode === enriched.id ? { ...p, ingredients: ingredientsStr } : p
              ));
              enrichedCount++;
            }
          }
        }
      } catch (err) {
        console.error('Ingredient enrichment batch failed:', err);
      }

      setCollectProgress({ current: Math.min(i + BATCH_SIZE, toEnrich.length), total: toEnrich.length });
    }

    console.log(`[EnrichIngredients] Enriched ${enrichedCount}/${toEnrich.length} products`);
    setIsBatchEnrichingIngredients(false);
    setCollectProgress({ current: 0, total: 0 });
    setSelectedProducts(new Set());
    await loadProducts();
  };

  // Product completeness check
  const getProductCompleteness = (product: DisplayProduct) => {
    const hasDescription = !!(product.description && product.description.length > 50);
    const hasIngredients = !!(product.ingredients && product.ingredients.length > 0 && !/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(product.ingredients));
    const hasImage = !!(product.imageUrl && !product.imageUrl.includes('placeholder') && !product.imageUrl.includes('undefined'));
    const hasPrice = !!(product.price && product.price > 0);
    const hasCategory = !!product.category;

    const checks = { hasDescription, hasIngredients, hasImage, hasPrice, hasCategory };
    const score = Object.values(checks).filter(Boolean).length;
    const total = Object.keys(checks).length;

    return { ...checks, score, total, percent: Math.round((score / total) * 100) };
  };

  // Category list
  const categories = Array.from(new Set(products.map((p) => p.category).filter(Boolean))) as string[];

  // Filtering
  const filteredProducts = products.filter((product) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchSearch =
        product.barcode.toLowerCase().includes(query) ||
        product.name.toLowerCase().includes(query) ||
        product.koreanName.toLowerCase().includes(query) ||
        product.brand?.toLowerCase().includes(query);
      if (!matchSearch) return false;
    }
    if (filterCategory !== 'all' && product.category !== filterCategory) return false;
    if (filterDisplay === 'displayed' && !product.isDisplayed) return false;
    if (filterDisplay === 'hidden' && product.isDisplayed) return false;
    if (showMissingOnly) {
      const hasMissing =
        !product.price ||
        !product.ingredients ||
        (!product.weight || product.weight === 0) ||
        !product.category;
      if (!hasMissing) return false;
    }
    return true;
  });

  const formatCurrency = (amount: number | undefined) => {
    if (!amount) return '-';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Stats
  const stats = {
    total: products.length,
    withPrice: products.filter((p) => p.price > 0).length,
    withIngredients: products.filter((p) => p.ingredients && p.ingredients.length > 0).length,
    withWeight: products.filter((p) => p.weight && p.weight > 0).length,
    withCategory: products.filter((p) => p.category).length,
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-pink-500/20 border-t-pink-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products Management</h1>
          <p className="text-gray-600">View and Manage Products</p>
        </div>
      </div>

      {/* Products Content */}
      <ProductsStatsCards stats={stats} />

      <ProductsFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterCategory={filterCategory}
        onCategoryChange={setFilterCategory}
        categories={categories}
        filterDisplay={filterDisplay}
        onDisplayFilterChange={setFilterDisplay}
        showMissingOnly={showMissingOnly}
        onShowMissingChange={setShowMissingOnly}
        onRefresh={loadProducts}
      />

      <BatchActionBar
        selectedCount={selectedProducts.size}
        onClearSelection={() => setSelectedProducts(new Set())}
        onBatchShow={() => handleBatchSetDisplay(true)}
        onBatchHide={() => handleBatchSetDisplay(false)}
        onBatchCollect={handleBatchCollect}
        onBatchEnrichIngredients={handleBatchEnrichIngredients}
        onBatchEnrich={handleBatchEnrich}
        isBatchCollecting={isBatchCollecting}
        isBatchEnriching={isBatchEnriching}
        isBatchEnrichingIngredients={isBatchEnrichingIngredients}
        collectProgress={collectProgress}
      />

      <ProductsTable
        filteredProducts={filteredProducts}
        selectedProducts={selectedProducts}
        onSelectProduct={handleSelectProduct}
        onSelectAll={handleSelectAll}
        onSelectIncomplete={handleSelectIncomplete}
        onClearSelection={() => setSelectedProducts(new Set())}
        onToggleDisplay={handleToggleDisplay}
        onQuickCollect={handleQuickCollect}
        getProductCompleteness={getProductCompleteness}
        collectingProducts={collectingProducts}
        enrichingProducts={enrichingProducts}
        enrichmentResults={enrichmentResults}
        formatCurrency={formatCurrency}
      />
    </div>
  );
}
