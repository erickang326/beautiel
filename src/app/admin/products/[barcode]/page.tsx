'use client';

/**
 * Admin Product Edit Page
 * 상품 정보 수정 - Firebase + Google Sheets 동시 저장
 */

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getUnifiedProductById, DisplayProduct } from '@/services/unifiedProductService';
import { saveProduct } from '@/services/firebase/productService';
import { ProductCategory, CrawlPriceMap, CrawlPriceEntry } from '@/types/product';

// 카테고리 목록
const CATEGORIES: ProductCategory[] = [
  'Cleanser', 'Toner', 'Emulsion', 'Serum', 'Ampoule', 'Essence',
  'Moisturizer', 'Cream', 'Sunscreen', 'Mask', 'Eye Care', 'Lip Care', 'Mist', 'Peeling',
  'Shampoo', 'Conditioner', 'Hair Treatment', 'Hair Styling',
  'Body Wash', 'Body Lotion', 'Hand Cream', 'Body Scrub',
  'Foundation', 'Lipstick', 'Eye Makeup', 'Blush', 'Primer',
  'Beauty Device', 'Tools', 'Accessory', 'Mens Care', 'Baby Care', 'Other'
];

// 피부 타입 목록
const SKIN_TYPES = ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal', 'All'];

interface ProductFormData {
  name: string;
  koreanName: string;
  brand: string;
  category: ProductCategory;
  price: number;
  capacity: string;
  description: string;
  ingredients: string;
  keyIngredients: string[];
  suitableFor: string[];
  features: string[];
  tagline: string;
  howToUse: string;
  imageUrl: string;
}

export default function AdminProductEditPage({
  params
}: {
  params: Promise<{ barcode: string }>
}) {
  const { barcode } = use(params);
  const router = useRouter();

  const [product, setProduct] = useState<DisplayProduct | null>(null);
  const [formData, setFormData] = useState<ProductFormData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{
    firebase: 'idle' | 'saving' | 'success' | 'error';
    message?: string;
  }>({ firebase: 'idle' });

  // 새 키 성분 입력용
  const [newKeyIngredient, setNewKeyIngredient] = useState('');
  const [newFeature, setNewFeature] = useState('');

  useEffect(() => {
    loadProduct();
  }, [barcode]);

  const loadProduct = async () => {
    setIsLoading(true);
    try {
      const data = await getUnifiedProductById(barcode);
      if (data) {
        setProduct(data);
        // 폼 데이터 초기화
        setFormData({
          name: data.name || '',
          koreanName: data.koreanName || '',
          brand: data.brand || '',
          category: (data.category as ProductCategory) || 'Other',
          price: data.price || 0,
          capacity: data.capacity || '',
          description: data.description || data.longDescription || '',
          ingredients: data.ingredients || '',
          keyIngredients: data.keyIngredients || [],
          suitableFor: data.suitableFor || [],
          features: data.features || [],
          tagline: data.tagline || '',
          howToUse: data.howToUse || '',
          imageUrl: data.imageUrl || '',
        });
      }
    } catch (error) {
      console.error('Error loading product:', error);
    }
    setIsLoading(false);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    if (!formData) return;
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'price' ? parseFloat(value) || 0 : value,
    });
  };

  const handleSkinTypeToggle = (skinType: string) => {
    if (!formData) return;
    const newSuitableFor = formData.suitableFor.includes(skinType)
      ? formData.suitableFor.filter(s => s !== skinType)
      : [...formData.suitableFor, skinType];
    setFormData({ ...formData, suitableFor: newSuitableFor });
  };

  const handleAddKeyIngredient = () => {
    if (!formData || !newKeyIngredient.trim()) return;
    setFormData({
      ...formData,
      keyIngredients: [...formData.keyIngredients, newKeyIngredient.trim()],
    });
    setNewKeyIngredient('');
  };

  const handleRemoveKeyIngredient = (index: number) => {
    if (!formData) return;
    setFormData({
      ...formData,
      keyIngredients: formData.keyIngredients.filter((_, i) => i !== index),
    });
  };

  const handleAddFeature = () => {
    if (!formData || !newFeature.trim()) return;
    setFormData({
      ...formData,
      features: [...formData.features, newFeature.trim()],
    });
    setNewFeature('');
  };

  const handleRemoveFeature = (index: number) => {
    if (!formData) return;
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index),
    });
  };

  const handleSave = async () => {
    if (!formData || !product) return;

    setIsSaving(true);
    setSaveStatus({ firebase: 'saving' });

    try {
      await saveProduct(barcode, {
        name: formData.name,
        tagline: formData.tagline || formData.koreanName,
        description: formData.description,
        price: formData.price,
        category: formData.category,
        brand: formData.brand,
        imageUrl: formData.imageUrl,
        ingredients: formData.ingredients.split(',').map(i => i.trim()).filter(Boolean),
        keyIngredients: formData.keyIngredients,
        suitableFor: formData.suitableFor,
        features: formData.features,
        howToUse: formData.howToUse,
        volume: formData.capacity,
      });

      setSaveStatus({ firebase: 'success' });

      // 3초 후 상태 리셋
      setTimeout(() => {
        setSaveStatus({ firebase: 'idle' });
      }, 3000);

    } catch (error: unknown) {
      console.error('Error saving product:', error);
      setSaveStatus({
        firebase: 'error',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }

    setIsSaving(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-pink-500/20 border-t-pink-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!product || !formData) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">404</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h1>
        <p className="text-gray-600 mb-4">Barcode: {barcode}</p>
        <Link href="/admin/products" className="text-pink-600 hover:text-pink-700">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/products"
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Edit Product</h1>
            <p className="text-sm text-gray-500">Barcode: {barcode}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className={`px-6 py-2 rounded-lg flex items-center gap-2 disabled:opacity-50 ${
              saveStatus.firebase === 'success'
                ? 'bg-green-500 hover:bg-green-600'
                : saveStatus.firebase === 'error'
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-pink-500 hover:bg-pink-600'
            } text-white`}
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Saving...
              </>
            ) : saveStatus.firebase === 'success' ? (
              'Saved ✓'
            ) : saveStatus.firebase === 'error' ? (
              'Error'
            ) : (
              'Save Changes'
            )}
          </button>
        </div>
      </div>

      {/* Save Status */}
      {saveStatus.firebase !== 'idle' && (
        <div className={`p-4 rounded-lg ${
          saveStatus.firebase === 'error' ? 'bg-red-50 text-red-700' :
          saveStatus.firebase === 'success' ? 'bg-green-50 text-green-700' :
          'bg-blue-50 text-blue-700'
        }`}>
          <div className="flex items-center gap-2">
            {saveStatus.firebase === 'saving' && <span className="text-blue-600">Saving...</span>}
            {saveStatus.firebase === 'success' && <span className="text-green-600">Saved successfully</span>}
            {saveStatus.firebase === 'error' && <span className="text-red-600">Save failed</span>}
          </div>
          {saveStatus.message && <p className="text-sm mt-1">{saveStatus.message}</p>}
        </div>
      )}

      {/* Main Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Image */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Product Image</h3>
            <div className="aspect-square rounded-lg border-2 border-dashed border-gray-300 overflow-hidden bg-gray-50 mb-3">
              {formData.imageUrl ? (
                <img
                  src={formData.imageUrl}
                  alt={formData.name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/product-placeholder.png';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>
            <input
              type="text"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleInputChange}
              placeholder="Image URL"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            />
            <p className="text-xs text-gray-500 mt-2">
              Enter image URL manually
            </p>
          </div>
        </div>

        {/* Right: Form Fields */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Name (English)
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Name (Korean)
                </label>
                <input
                  type="text"
                  name="koreanName"
                  value={formData.koreanName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price (USD)
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  step="0.01"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Volume/Capacity
                </label>
                <input
                  type="text"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  placeholder="e.g., 50ml"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  name="tagline"
                  value={formData.tagline}
                  onChange={handleInputChange}
                  placeholder="Short tagline..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  placeholder="Describe the product..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  How to Use
                </label>
                <textarea
                  name="howToUse"
                  value={formData.howToUse}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  placeholder="Usage instructions..."
                />
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ingredients</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Ingredients (comma-separated)
                </label>
                <textarea
                  name="ingredients"
                  value={formData.ingredients}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  placeholder="Water, Glycerin, Niacinamide, ..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Key Ingredients
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.keyIngredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                    >
                      {ingredient}
                      <button
                        type="button"
                        onClick={() => handleRemoveKeyIngredient(index)}
                        className="hover:text-green-900"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newKeyIngredient}
                    onChange={(e) => setNewKeyIngredient(e.target.value)}
                    placeholder="Add key ingredient"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddKeyIngredient())}
                  />
                  <button
                    type="button"
                    onClick={handleAddKeyIngredient}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* AI Fields */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              AI & Recommendation Fields
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Suitable For (Skin Types)
                </label>
                <div className="flex flex-wrap gap-2">
                  {SKIN_TYPES.map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleSkinTypeToggle(type)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                        formData.suitableFor.includes(type)
                          ? 'bg-pink-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Features
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.features.map((feature, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {feature}
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(index)}
                        className="hover:text-blue-900"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    placeholder="Add feature (e.g., Hydrating, Anti-aging)"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
                  />
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price Comparison Table */}
      {product.crawlPrices && (
        <PriceComparisonTable crawlPrices={product.crawlPrices} />
      )}

      {/* Bottom Actions */}
      <div className="flex justify-end gap-3 pb-8">
        <Link
          href="/admin/products"
          className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
        >
          Cancel
        </Link>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className={`px-6 py-2 rounded-lg disabled:opacity-50 ${
            saveStatus.firebase === 'success'
              ? 'bg-green-500 hover:bg-green-600'
              : saveStatus.firebase === 'error'
              ? 'bg-red-500 hover:bg-red-600'
              : 'bg-pink-500 hover:bg-pink-600'
          } text-white`}
        >
          {isSaving ? 'Saving...' : saveStatus.firebase === 'success' ? 'Saved ✓' : saveStatus.firebase === 'error' ? 'Error' : 'Save Changes'}
        </button>
      </div>

    </div>
  );
}

const SOURCE_LABELS: Record<string, string> = {
  jolse: 'Jolse',
  beautyboxkorea: 'BeautyBoxKorea',
  smkoreabeauty: 'SM Korea Beauty',
  bestkoreanskincare: 'Best Korean Skincare',
};

function PriceComparisonTable({ crawlPrices }: { crawlPrices: CrawlPriceMap }) {
  const sources = (['jolse', 'beautyboxkorea', 'smkoreabeauty', 'bestkoreanskincare'] as const)
    .filter(id => crawlPrices[id])
    .map(id => ({ id, ...crawlPrices[id]! }));

  if (sources.length === 0) return null;

  const lowestPrice = Math.min(...sources.map(s => s.price));

  const fmt = (n: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Price Comparison (Crawled)</h3>
        {crawlPrices.crawledAt && (
          <span className="text-xs text-gray-400">
            Last crawled: {new Date(crawlPrices.crawledAt).toLocaleDateString()}
          </span>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 px-3 font-medium text-gray-600">Source</th>
              <th className="text-right py-2 px-3 font-medium text-gray-600">Sale Price</th>
              <th className="text-right py-2 px-3 font-medium text-gray-600">Regular Price</th>
              <th className="text-right py-2 px-3 font-medium text-gray-600">Discount</th>
              <th className="text-center py-2 px-3 font-medium text-gray-600">Link</th>
            </tr>
          </thead>
          <tbody>
            {sources.map(src => {
              const discount = src.originalPrice && src.originalPrice > src.price
                ? Math.round((1 - src.price / src.originalPrice) * 100)
                : null;
              const isLowest = src.price === lowestPrice;

              return (
                <tr
                  key={src.id}
                  className={`border-b border-gray-100 ${isLowest ? 'bg-green-50' : ''}`}
                >
                  <td className="py-2.5 px-3 font-medium text-gray-900">
                    {SOURCE_LABELS[src.id] || src.id}
                    {isLowest && (
                      <span className="ml-2 px-1.5 py-0.5 bg-green-100 text-green-700 text-xs rounded">
                        Lowest
                      </span>
                    )}
                  </td>
                  <td className={`py-2.5 px-3 text-right font-semibold ${isLowest ? 'text-green-700' : 'text-gray-900'}`}>
                    {fmt(src.price)}
                  </td>
                  <td className="py-2.5 px-3 text-right text-gray-500">
                    {src.originalPrice ? fmt(src.originalPrice) : '-'}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    {discount ? (
                      <span className="text-red-500 font-medium">-{discount}%</span>
                    ) : '-'}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {src.url ? (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:text-blue-700 underline"
                      >
                        View
                      </a>
                    ) : '-'}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-gray-50">
              <td className="py-2.5 px-3 font-semibold text-gray-900">Lowest</td>
              <td className="py-2.5 px-3 text-right font-bold text-green-700">{fmt(lowestPrice)}</td>
              <td colSpan={3} className="py-2.5 px-3 text-right text-xs text-gray-400">
                {sources.find(s => s.price === lowestPrice)
                  ? SOURCE_LABELS[sources.find(s => s.price === lowestPrice)!.id]
                  : ''}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
