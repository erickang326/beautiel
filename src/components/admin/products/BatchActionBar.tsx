'use client';

/**
 * 일괄 작업 바 컴포넌트
 */

interface BatchActionBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onBatchShow: () => void;
  onBatchHide: () => void;
  onBatchCollect: () => void;
  onBatchEnrichIngredients: () => void;
  onBatchEnrich: () => void;
  isBatchCollecting: boolean;
  isBatchEnriching: boolean;
  isBatchEnrichingIngredients: boolean;
  collectProgress: { current: number; total: number };
}

export default function BatchActionBar({
  selectedCount,
  onClearSelection,
  onBatchShow,
  onBatchHide,
  onBatchCollect,
  onBatchEnrichIngredients,
  isBatchCollecting,
  isBatchEnrichingIngredients,
  collectProgress,
}: BatchActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="bg-pink-50 border border-pink-200 rounded-xl p-4 flex flex-wrap gap-3 items-center">
      <span className="text-sm font-medium text-pink-800">
        {selectedCount} selected
      </span>

      <button onClick={onClearSelection} className="text-sm text-gray-600 hover:text-gray-800">
        Clear
      </button>

      <div className="flex-1" />

      <button
        onClick={onBatchShow}
        className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm hover:bg-green-200"
      >
        Show
      </button>
      <button
        onClick={onBatchHide}
        className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200"
      >
        Hide
      </button>
      <button
        onClick={onBatchCollect}
        disabled={isBatchCollecting}
        className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm hover:bg-blue-200 disabled:opacity-50"
      >
        {isBatchCollecting
          ? `Collecting ${collectProgress.current}/${collectProgress.total}...`
          : 'Auto Collect'}
      </button>
      <button
        onClick={onBatchEnrichIngredients}
        disabled={isBatchEnrichingIngredients}
        className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg text-sm hover:bg-purple-200 disabled:opacity-50"
      >
        {isBatchEnrichingIngredients
          ? `Enriching ${collectProgress.current}/${collectProgress.total}...`
          : 'Enrich Ingredients'}
      </button>
    </div>
  );
}
