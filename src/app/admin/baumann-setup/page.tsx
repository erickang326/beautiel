'use client';

/**
 * Admin: Baumann Recommendation Setup
 * Generate & store pre-computed recommendations for all 16 Baumann skin types.
 * Includes a full preview grid: 16 types × 5 steps × top 5 products.
 */

import { useState, useEffect } from 'react';
import { auth } from '@/config/firebase';

interface RecommendationStatus {
  generated: boolean;
  generatedAt?: string;
  productCount?: number;
  filledSlots?: number;
  totalSlots?: number;
}

interface GenerateResult {
  success: boolean;
  generatedAt: string;
  productCount: number;
  typesGenerated: number;
  filledSlots: number;
  totalSlots: number;
  error?: string;
}

interface ProductPreview {
  productId: string;
  score: number;
  name: string;
  brand: string;
  price: number;
  category: string;
  imageUrl: string;
}

interface PreviewData extends RecommendationStatus {
  preview: Record<string, Record<string, ProductPreview[]>>;
}

const BAUMANN_TYPES = [
  'DSPT', 'DSPW', 'DSNT', 'DSNW',
  'DRPT', 'DRPW', 'DRNT', 'DRNW',
  'OSPT', 'OSPW', 'OSNT', 'OSNW',
  'ORPT', 'ORPW', 'ORNT', 'ORNW',
];

const STEP_ORDER = ['cleanse', 'tone', 'treat', 'moisturize', 'protect'];
const STEP_LABELS: Record<string, string> = {
  cleanse: '클렌징',
  tone: '토너',
  treat: '트리트먼트',
  moisturize: '모이스처라이저',
  protect: '선케어',
};
const STEP_ICONS: Record<string, string> = {
  cleanse: '🧼',
  tone: '💧',
  treat: '✨',
  moisturize: '🧴',
  protect: '☀️',
};

// Baumann type axis descriptions
const TYPE_DESC: Record<string, string> = {
  D: '건성', O: '지성', S: '민감성', R: '저항성',
  P: '색소성', N: '비색소성', W: '주름성', T: '팽팽함',
};

function getBaumannDesc(type: string): string {
  if (type.length !== 4) return type;
  const [a, b, c, d] = type;
  return `${TYPE_DESC[a] || a}·${TYPE_DESC[b] || b}·${TYPE_DESC[c] || c}·${TYPE_DESC[d] || d}`;
}

export default function BaumannSetupPage() {
  const [status, setStatus] = useState<RecommendationStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewData, setPreviewData] = useState<PreviewData | null>(null);
  const [selectedType, setSelectedType] = useState<string>('DSPT');

  const getToken = async () => auth?.currentUser?.getIdToken();

  const fetchStatus = async () => {
    try {
      const token = await getToken();
      const res = await fetch('/api/admin/baumann-generate', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setStatus(data);
    } catch {
      setError('Failed to load status');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setResult(null);
    setError(null);
    setPreviewData(null);

    try {
      const token = await getToken();
      const res = await fetch('/api/admin/baumann-generate', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data: GenerateResult = await res.json();

      if (!res.ok || data.error) {
        setError(data.error || 'Generation failed');
      } else {
        setResult(data);
        await fetchStatus();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLoadPreview = async () => {
    setIsLoadingPreview(true);
    try {
      const token = await getToken();
      const res = await fetch('/api/admin/baumann-generate?details=true', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data: PreviewData = await res.json();
      setPreviewData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load preview');
    } finally {
      setIsLoadingPreview(false);
    }
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString('ko-KR', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit',
    });

  const selectedPreview = previewData?.preview?.[selectedType];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Baumann 추천 설정</h1>
        <p className="text-gray-500 mt-1">
          16개 Baumann 피부타입 × 5단계별 추천 제품 5개씩 사전 생성 후 Firestore에 저장합니다.
        </p>
      </div>

      {/* Current Status */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">현재 상태</h2>

        {isLoading ? (
          <div className="flex items-center gap-2 text-gray-500">
            <div className="w-4 h-4 border-2 border-gray-300 border-t-pink-500 rounded-full animate-spin" />
            <span>불러오는 중...</span>
          </div>
        ) : status?.generated ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-green-500 text-xl">✓</span>
              <span className="font-medium text-green-700">추천 데이터 생성 완료</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs text-gray-500">마지막 생성</div>
                <div className="font-medium text-gray-900 text-sm">
                  {status.generatedAt ? formatDate(status.generatedAt) : '-'}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs text-gray-500">분석 제품 수</div>
                <div className="font-medium text-gray-900">{status.productCount?.toLocaleString()}개</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs text-gray-500">채워진 슬롯</div>
                <div className="font-medium text-gray-900">
                  {status.filledSlots} / {status.totalSlots}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs text-gray-500">단계당 추천</div>
                <div className="font-medium text-gray-900">5개</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-yellow-700">
            <span className="text-xl">⚠️</span>
            <span>아직 추천 데이터가 없습니다. 아래 버튼으로 생성하세요.</span>
          </div>
        )}
      </div>

      {/* Generate + Preview Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          {status?.generated ? '추천 재생성' : '추천 생성'}
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          DB의 모든 제품을 성분 호환성 기반으로 스코어링해 16개 타입별 추천을 계산 및 저장합니다.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex items-center gap-2 px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                생성 중... (20~30초)
              </>
            ) : (
              <>
                <span>⚡</span>
                {status?.generated ? '추천 재생성' : '추천 생성 시작'}
              </>
            )}
          </button>

          {status?.generated && (
            <button
              onClick={handleLoadPreview}
              disabled={isLoadingPreview}
              className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
            >
              {isLoadingPreview ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  로딩 중...
                </>
              ) : (
                <>
                  <span>🔍</span>
                  추천 미리보기
                </>
              )}
            </button>
          )}
        </div>

        {result && (
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2 text-green-700 font-medium mb-2">
              <span>✓</span> 생성 완료!
            </div>
            <div className="text-sm text-green-600 space-y-1">
              <div>분석 제품: {result.productCount.toLocaleString()}개</div>
              <div>생성 타입: {result.typesGenerated}개</div>
              <div>채워진 슬롯: {result.filledSlots}/{result.totalSlots}</div>
              <div>생성 시각: {formatDate(result.generatedAt)}</div>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            오류: {error}
          </div>
        )}
      </div>

      {/* Preview Grid */}
      {previewData?.preview && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">추천 미리보기</h2>
            <p className="text-sm text-gray-500 mt-1">
              타입을 선택하면 해당 피부타입의 5단계 추천 제품을 확인할 수 있습니다.
            </p>
          </div>

          {/* Type Selector Grid */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Baumann 16 타입 선택
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {BAUMANN_TYPES.map(type => {
                const typePreview = previewData.preview[type];
                const filledSteps = typePreview
                  ? Object.values(typePreview).filter(arr => arr.length > 0).length
                  : 0;
                const isSelected = selectedType === type;
                return (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    title={getBaumannDesc(type)}
                    className={`px-3 py-2 rounded-lg text-sm font-mono font-bold transition border-2 ${
                      isSelected
                        ? 'bg-pink-500 text-white border-pink-500'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-pink-300 hover:bg-pink-50'
                    }`}
                  >
                    <div>{type}</div>
                    <div className={`text-xs font-normal ${isSelected ? 'text-pink-100' : 'text-gray-400'}`}>
                      {filledSteps}/5
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Type Detail */}
          {selectedType && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl font-mono font-bold text-pink-600">{selectedType}</span>
                <span className="text-sm text-gray-500">{getBaumannDesc(selectedType)} 피부</span>
              </div>

              <div className="space-y-4">
                {STEP_ORDER.map(stepId => {
                  const products = selectedPreview?.[stepId] || [];
                  return (
                    <div key={stepId} className="border border-gray-100 rounded-xl overflow-hidden">
                      {/* Step Header */}
                      <div className="bg-gray-50 px-4 py-2 flex items-center gap-2 border-b border-gray-100">
                        <span className="text-lg">{STEP_ICONS[stepId]}</span>
                        <span className="font-semibold text-gray-700">
                          {STEP_LABELS[stepId]}
                        </span>
                        <span className="text-xs text-gray-400 ml-auto">
                          {products.length}개 추천
                        </span>
                      </div>

                      {/* Products */}
                      {products.length === 0 ? (
                        <div className="px-4 py-3 text-sm text-gray-400 italic">
                          추천 제품 없음
                        </div>
                      ) : (
                        <div className="divide-y divide-gray-50">
                          {products.map((p, idx) => (
                            <div key={p.productId} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition">
                              {/* Rank Badge */}
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                                idx === 0 ? 'bg-yellow-400 text-white' :
                                idx === 1 ? 'bg-gray-300 text-gray-700' :
                                idx === 2 ? 'bg-orange-300 text-white' :
                                'bg-gray-100 text-gray-500'
                              }`}>
                                {idx + 1}
                              </div>

                              {/* Product Image */}
                              {p.imageUrl ? (
                                <img
                                  src={p.imageUrl}
                                  alt={p.name}
                                  className="w-10 h-10 object-cover rounded-lg flex-shrink-0 bg-gray-100"
                                  onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                />
                              ) : (
                                <div className="w-10 h-10 rounded-lg bg-gray-100 flex-shrink-0" />
                              )}

                              {/* Info */}
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-gray-900 text-sm truncate">
                                  {p.name}
                                </div>
                                <div className="text-xs text-gray-500 flex items-center gap-2">
                                  {p.brand && <span>{p.brand}</span>}
                                  {p.category && (
                                    <span className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500">
                                      {p.category}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Price & Score */}
                              <div className="flex-shrink-0 text-right">
                                <div className="text-sm font-semibold text-gray-900">
                                  ${p.price.toFixed(2)}
                                </div>
                                <div className="text-xs text-pink-500 font-medium">
                                  ★ {p.score.toFixed(2)}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* How it works */}
      <div className="bg-blue-50 rounded-xl border border-blue-100 p-6">
        <h2 className="text-base font-semibold text-blue-900 mb-3">작동 방식</h2>
        <ol className="space-y-2 text-sm text-blue-800">
          <li className="flex gap-2">
            <span className="font-bold">1.</span>
            Firebase에서 전체 제품 로드 → 성분 호환성 기반으로 16개 타입별 5단계 × 5제품 스코어링
          </li>
          <li className="flex gap-2">
            <span className="font-bold">2.</span>
            결과를 Firestore <code className="bg-blue-100 px-1 rounded">config/baumannRecommendations</code>에 저장
          </li>
          <li className="flex gap-2">
            <span className="font-bold">3.</span>
            AI 챗은 저장된 데이터만 조회 → 매번 계산 없이 즉시 응답
          </li>
          <li className="flex gap-2">
            <span className="font-bold">4.</span>
            제품 DB가 크게 변경된 경우 재생성 클릭
          </li>
        </ol>
      </div>
    </div>
  );
}
