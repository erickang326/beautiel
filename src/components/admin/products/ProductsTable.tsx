'use client';

/**
 * 제품 테이블 컴포넌트
 */

import Link from 'next/link';
import type { DisplayProduct } from '@/services/unifiedProductService';

interface ProductCompleteness {
  hasDescription: boolean;
  hasIngredients: boolean;
  hasImage: boolean;
  hasPrice: boolean;
  hasCategory: boolean;
  score: number;
  total: number;
  percent: number;
}

interface ProductsTableProps {
  filteredProducts: DisplayProduct[];
  selectedProducts: Set<string>;
  onSelectProduct: (barcode: string) => void;
  onSelectAll: () => void;
  onSelectIncomplete: () => void;
  onClearSelection: () => void;
  onToggleDisplay: (product: DisplayProduct) => void;
  onQuickCollect: (product: DisplayProduct) => void;
  getProductCompleteness: (product: DisplayProduct) => ProductCompleteness;
  collectingProducts: Set<string>;
  enrichingProducts: Set<string>;
  enrichmentResults: Record<string, { success: boolean; enriched: string[]; errors: string[] }>;
  formatCurrency: (amount: number | undefined) => string;
}

export default function ProductsTable({
  filteredProducts,
  selectedProducts,
  onSelectProduct,
  onSelectAll,
  onToggleDisplay,
  onQuickCollect,
  getProductCompleteness,
  collectingProducts,
  formatCurrency,
}: ProductsTableProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Table Header */}
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <span className="text-sm text-gray-600">
          {filteredProducts.length} products
        </span>
        <button
          onClick={onSelectAll}
          className="text-sm text-pink-600 hover:text-pink-700"
        >
          {selectedProducts.size === filteredProducts.length ? 'Deselect All' : 'Select All'}
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectedProducts.size === filteredProducts.length && filteredProducts.length > 0}
                  onChange={onSelectAll}
                  className="rounded border-gray-300"
                />
              </th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Product</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Category</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Price</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Completeness</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Display</th>
              <th className="text-center px-4 py-3 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(product => {
              const completeness = getProductCompleteness(product);
              const isCollecting = collectingProducts.has(product.barcode);

              return (
                <tr
                  key={product.barcode}
                  className={`border-b border-gray-100 hover:bg-gray-50 ${
                    selectedProducts.has(product.barcode) ? 'bg-pink-50/50' : ''
                  }`}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedProducts.has(product.barcode)}
                      onChange={() => onSelectProduct(product.barcode)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                        {product.imageUrl && !product.imageUrl.includes('placeholder') ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                            N/A
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/admin/products/${product.barcode}`}
                          className="font-medium text-gray-900 hover:text-pink-600 truncate block"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-gray-500 truncate">
                          {product.brand} | {product.barcode}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {product.category || '-'}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-gray-900">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            completeness.percent === 100 ? 'bg-green-500' :
                            completeness.percent >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${completeness.percent}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">{completeness.percent}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => onToggleDisplay(product)}
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        product.isDisplayed
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {product.isDisplayed ? 'Shown' : 'Hidden'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        href={`/admin/products/${product.barcode}`}
                        className="text-blue-600 hover:text-blue-700 text-xs"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => onQuickCollect(product)}
                        disabled={isCollecting}
                        className="text-purple-600 hover:text-purple-700 text-xs disabled:opacity-50"
                      >
                        {isCollecting ? 'Collecting...' : 'Collect'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>No products found</p>
        </div>
      )}
    </div>
  );
}
