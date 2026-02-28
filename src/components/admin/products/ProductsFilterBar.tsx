'use client';

/**
 * 제품 필터 바 컴포넌트
 */

interface ProductsFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
  filterDisplay: 'all' | 'displayed' | 'hidden';
  onDisplayFilterChange: (filter: 'all' | 'displayed' | 'hidden') => void;
  showMissingOnly: boolean;
  onShowMissingChange: (show: boolean) => void;
  onRefresh: () => void;
}

export default function ProductsFilterBar({
  searchQuery,
  onSearchChange,
  filterCategory,
  onCategoryChange,
  categories,
  filterDisplay,
  onDisplayFilterChange,
  showMissingOnly,
  onShowMissingChange,
  onRefresh,
}: ProductsFilterBarProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-3 items-center">
      {/* 검색 */}
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by name, barcode, brand..."
        className="flex-1 min-w-[200px] px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
      />

      {/* 카테고리 필터 */}
      <select
        value={filterCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
      >
        <option value="all">All Categories</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* 표시 상태 필터 */}
      <select
        value={filterDisplay}
        onChange={(e) => onDisplayFilterChange(e.target.value as 'all' | 'displayed' | 'hidden')}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
      >
        <option value="all">All Display</option>
        <option value="displayed">Displayed</option>
        <option value="hidden">Hidden</option>
      </select>

      {/* 누락 필터 */}
      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input
          type="checkbox"
          checked={showMissingOnly}
          onChange={(e) => onShowMissingChange(e.target.checked)}
          className="rounded border-gray-300"
        />
        Missing data only
      </label>

      {/* 새로고침 */}
      <button
        onClick={onRefresh}
        className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm"
      >
        Refresh
      </button>
    </div>
  );
}
