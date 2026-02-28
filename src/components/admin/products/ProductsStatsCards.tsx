'use client';

/**
 * 제품 통계 카드 컴포넌트
 */

interface Stats {
  total: number;
  withPrice: number;
  withIngredients: number;
  withWeight: number;
  withCategory: number;
}

export default function ProductsStatsCards({ stats }: { stats: Stats }) {
  const cards = [
    { label: 'Total', value: stats.total, color: 'bg-blue-100 text-blue-800' },
    { label: 'With Price', value: stats.withPrice, color: 'bg-green-100 text-green-800' },
    { label: 'With Ingredients', value: stats.withIngredients, color: 'bg-purple-100 text-purple-800' },
    { label: 'With Category', value: stats.withCategory, color: 'bg-pink-100 text-pink-800' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map(card => (
        <div key={card.label} className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-600">{card.label}</p>
          <p className="text-2xl font-bold text-gray-900">{card.value}</p>
          <p className="text-xs text-gray-400 mt-1">
            {stats.total > 0 ? `${Math.round((card.value / stats.total) * 100)}%` : '0%'}
          </p>
        </div>
      ))}
    </div>
  );
}
