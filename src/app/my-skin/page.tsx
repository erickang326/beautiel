'use client';

/**
 * My Skin Profile 페이지
 * localStorage 기반 피부 프로필 정보 표시 (로그인 불필요)
 * Baumann 피부타입 결과, 축별 분석, 피부 고민, 알레르기, 루틴 추천
 */

import Link from 'next/link';
import { useUserPreferences } from '@/contexts/UserPreferencesContext';
import { Navbar, Footer } from '@/components/layout';
import { BAUMANN_AXES_LABELS } from '@/config/constants';
import {
  BAUMANN_TYPE_INFO,
  getBaumannTypeInfo,
  getCareDifficulty,
} from '@/config/baumann-types';
import type { BaumannSkinType, BaumannAxes } from '@/types/baumann';
import { isBaumannSkinType, parseBaumannType } from '@/types/baumann';

// 축 키 순서 (표시용)
const AXIS_KEYS = ['hydration', 'sensitivity', 'pigmentation', 'wrinkle'] as const;

// 관리 난이도별 색상/라벨
const DIFFICULTY_CONFIG: Record<string, { color: string; bgClass: string }> = {
  Easy: { color: 'text-green-600 dark:text-green-400', bgClass: 'bg-green-100 dark:bg-green-900/30' },
  Moderate: { color: 'text-blue-600 dark:text-blue-400', bgClass: 'bg-blue-100 dark:bg-blue-900/30' },
  Challenging: { color: 'text-amber-600 dark:text-amber-400', bgClass: 'bg-amber-100 dark:bg-amber-900/30' },
  Complex: { color: 'text-red-600 dark:text-red-400', bgClass: 'bg-red-100 dark:bg-red-900/30' },
};

export default function MySkinPage() {
  const { skinProfile, hasCompletedQuiz } = useUserPreferences();

  // Baumann 타입 정보 파싱
  const baumannCode = skinProfile.baumannType as string | undefined;
  const isValidCode = baumannCode ? isBaumannSkinType(baumannCode) : false;
  const typeInfo = isValidCode ? getBaumannTypeInfo(baumannCode as BaumannSkinType) : null;
  const axes: BaumannAxes | null = skinProfile.baumannAxes ?? (isValidCode ? parseBaumannType(baumannCode as BaumannSkinType) : null);
  const difficulty = axes ? getCareDifficulty(axes) : null;
  const diffConfig = difficulty ? DIFFICULTY_CONFIG[difficulty] : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* 네비게이션 */}
      <Navbar />

      {/* 메인 콘텐츠 */}
      <main className="flex-1">
        {/* 히어로 섹션 */}
        <section className="w-full py-16 sm:py-20 bg-gradient-to-b from-surface to-background">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl text-primary">
                face_retouching_natural
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              My Skin Profile
            </h1>
            <p className="text-muted text-lg max-w-xl mx-auto">
              Your personalized Baumann skin type analysis and recommended skincare routine.
            </p>
          </div>
        </section>

        {/* 콘텐츠 영역 */}
        <section className="w-full pb-20">
          <div className="max-w-3xl mx-auto px-6">
            {!hasCompletedQuiz ? (
              /* ========== 퀴즈 미완료 상태 ========== */
              <div className="rounded-2xl bg-card border border-border/50 shadow-sm p-8 sm:p-12 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-5xl text-primary">quiz</span>
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-3">
                  Discover Your Skin Type
                </h2>
                <p className="text-muted max-w-md mx-auto mb-8 leading-relaxed">
                  Take our quick Baumann Skin Type Quiz to unlock your personalized skin profile,
                  tailored routine recommendations, and ingredient guidance.
                </p>
                <Link
                  href="/profile-setup"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-semibold text-lg hover:bg-primary-hover transition-colors shadow-lg hover:shadow-xl active:scale-[0.98]"
                >
                  <span className="material-symbols-outlined text-xl">arrow_forward</span>
                  Take the Skin Quiz
                </Link>
                <p className="text-xs text-muted mt-4">
                  Only takes about 2 minutes. No sign-up required.
                </p>
              </div>
            ) : (
              /* ========== 퀴즈 완료 상태 ========== */
              <div className="flex flex-col gap-6">

                {/* --- Baumann 타입 카드 --- */}
                <div className="rounded-2xl bg-card border border-border/50 shadow-sm p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    {/* 타입 코드 뱃지 */}
                    <div className="flex-shrink-0 w-28 h-28 rounded-2xl bg-primary/10 border-2 border-primary/20 flex flex-col items-center justify-center">
                      <span className="text-4xl font-black text-primary tracking-wider">
                        {baumannCode ?? '----'}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-primary/70 mt-1 font-semibold">
                        Baumann Type
                      </span>
                    </div>

                    {/* 타입 설명 */}
                    <div className="flex-1 text-center sm:text-left">
                      <h2 className="text-xl font-bold text-foreground mb-1">
                        {typeInfo?.label ?? 'Your Skin Type'}
                      </h2>
                      {diffConfig && difficulty && (
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${diffConfig.bgClass} ${diffConfig.color} mb-3`}>
                          <span className="material-symbols-outlined text-[14px]">
                            {difficulty === 'Easy' ? 'check_circle' : difficulty === 'Moderate' ? 'info' : difficulty === 'Challenging' ? 'warning' : 'error'}
                          </span>
                          {difficulty} Care
                        </span>
                      )}
                      <p className="text-sm text-muted leading-relaxed mt-2">
                        {typeInfo?.description ?? 'Complete the skin quiz to see your detailed analysis.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* --- 4 축 분석 바 --- */}
                {axes && (
                  <div className="rounded-2xl bg-card border border-border/50 shadow-sm p-6 sm:p-8">
                    <h3 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">analytics</span>
                      Skin Axis Analysis
                    </h3>
                    <div className="flex flex-col gap-4">
                      {AXIS_KEYS.map((axisKey) => {
                        const axisConfig = BAUMANN_AXES_LABELS[axisKey];
                        const userValue = axes[axisKey] as string;
                        const axisDetail = (axisConfig as Record<string, unknown>)[userValue] as {
                          label: string;
                          icon: string;
                          color: string;
                        };

                        // 좌측/우측 옵션 결정 (첫 번째 = D/S/P/W, 두 번째 = O/R/N/T)
                        const firstKey = axisKey === 'hydration' ? 'D' : axisKey === 'sensitivity' ? 'S' : axisKey === 'pigmentation' ? 'P' : 'W';
                        const secondKey = axisKey === 'hydration' ? 'O' : axisKey === 'sensitivity' ? 'R' : axisKey === 'pigmentation' ? 'N' : 'T';
                        const firstOption = (axisConfig as Record<string, unknown>)[firstKey] as { label: string; icon: string; color: string };
                        const secondOption = (axisConfig as Record<string, unknown>)[secondKey] as { label: string; icon: string; color: string };
                        const isFirst = userValue === firstKey;

                        return (
                          <div key={axisKey} className="flex flex-col gap-1.5">
                            {/* 축 라벨 */}
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                                {axisConfig.label}
                              </span>
                              <span className="flex items-center gap-1 text-sm font-semibold text-foreground">
                                <span className="material-symbols-outlined text-[16px]" style={{ color: axisDetail.color }}>
                                  {axisDetail.icon}
                                </span>
                                {axisDetail.label}
                              </span>
                            </div>

                            {/* 시각적 바 */}
                            <div className="relative h-8 rounded-full bg-surface border border-border/30 overflow-hidden flex">
                              {/* 좌측 절반 */}
                              <div
                                className={`flex-1 flex items-center justify-center gap-1 text-xs font-medium transition-all ${
                                  isFirst
                                    ? 'text-white'
                                    : 'text-muted/60'
                                }`}
                                style={isFirst ? { backgroundColor: firstOption.color } : undefined}
                              >
                                <span className="material-symbols-outlined text-[14px]">{firstOption.icon}</span>
                                <span className="hidden sm:inline">{firstOption.label}</span>
                              </div>

                              {/* 중앙 구분선 */}
                              <div className="w-px bg-border/50" />

                              {/* 우측 절반 */}
                              <div
                                className={`flex-1 flex items-center justify-center gap-1 text-xs font-medium transition-all ${
                                  !isFirst
                                    ? 'text-white'
                                    : 'text-muted/60'
                                }`}
                                style={!isFirst ? { backgroundColor: secondOption.color } : undefined}
                              >
                                <span className="material-symbols-outlined text-[14px]">{secondOption.icon}</span>
                                <span className="hidden sm:inline">{secondOption.label}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* --- 피부 고민 --- */}
                {skinProfile.concerns.length > 0 && (
                  <div className="rounded-2xl bg-card border border-border/50 shadow-sm p-6 sm:p-8">
                    <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">healing</span>
                      Skin Concerns
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skinProfile.concerns.map((concern) => (
                        <span
                          key={concern}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/15"
                        >
                          <span className="material-symbols-outlined text-[16px]">check_circle</span>
                          {concern}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* --- 알레르기 --- */}
                {skinProfile.allergies.length > 0 && (
                  <div className="rounded-2xl bg-card border border-border/50 shadow-sm p-6 sm:p-8">
                    <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-red-500">emergency</span>
                      Allergies & Sensitivities
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skinProfile.allergies.map((allergy) => (
                        <span
                          key={allergy}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium border border-red-200 dark:border-red-800/40"
                        >
                          <span className="material-symbols-outlined text-[16px]">block</span>
                          {allergy}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* --- 추천 루틴 & 성분 --- */}
                {typeInfo && (
                  <div className="rounded-2xl bg-card border border-border/50 shadow-sm p-6 sm:p-8">
                    <h3 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">spa</span>
                      Recommended Routine
                    </h3>

                    {/* 루틴 포커스 */}
                    <div className="mb-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-0.5">target</span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                            Routine Focus
                          </p>
                          <p className="text-sm text-foreground leading-relaxed">
                            {typeInfo.routineFocus}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 추천 성분 */}
                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-foreground mb-3 flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[18px] text-green-500">thumb_up</span>
                        Key Ingredients For You
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {typeInfo.keyIngredients.map((ingredient) => (
                          <span
                            key={ingredient}
                            className="px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-medium border border-green-200 dark:border-green-800/40"
                          >
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 피해야 할 성분 */}
                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-foreground mb-3 flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[18px] text-red-500">thumb_down</span>
                        Ingredients to Avoid
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {typeInfo.avoidIngredients.map((ingredient) => (
                          <span
                            key={ingredient}
                            className="px-3 py-1.5 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-medium border border-red-200 dark:border-red-800/40"
                          >
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 텍스처 선호도 */}
                    <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-surface border border-border/30">
                      <span className="material-symbols-outlined text-primary mt-0.5">texture</span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                          Texture Preference
                        </p>
                        <p className="text-sm text-foreground">
                          {typeInfo.texturePreference}
                        </p>
                      </div>
                    </div>

                    {/* SPF 메모 */}
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-border/30">
                      <span className="material-symbols-outlined text-amber-500 mt-0.5">wb_sunny</span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                          Sun Protection
                        </p>
                        <p className="text-sm text-foreground">
                          {typeInfo.spfNote}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* --- CTA: AI 상담 --- */}
                <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/15 shadow-sm p-6 sm:p-8 text-center">
                  <span className="material-symbols-outlined text-4xl text-primary mb-3">smart_toy</span>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    Want Personalized Advice?
                  </h3>
                  <p className="text-sm text-muted max-w-md mx-auto mb-5">
                    Chat with our AI skincare consultant for product recommendations
                    tailored to your {baumannCode} skin type.
                  </p>
                  <Link
                    href="/chat"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary-hover transition-colors shadow-md hover:shadow-lg active:scale-[0.98]"
                  >
                    <span className="material-symbols-outlined text-xl">chat</span>
                    Chat with AI Consultant
                  </Link>
                </div>

                {/* --- 퀴즈 다시하기 --- */}
                <div className="text-center pt-2">
                  <Link
                    href="/profile-setup"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-muted hover:text-primary hover:bg-surface border border-border/50 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">refresh</span>
                    Retake Skin Quiz
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* 푸터 */}
      <Footer />
    </div>
  );
}
