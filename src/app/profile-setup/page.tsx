'use client';

/**
 * Profile Setup Page
 * 피부 프로필 설정 - localStorage에 저장 (회원가입 불필요)
 */

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar, Footer } from '@/components/layout';
import { useUserPreferences } from '@/contexts/UserPreferencesContext';
import { SkinType } from '@/types/product';
import type { BaumannSkinType, BaumannAxes, BaumannQuizAnswers } from '@/types/baumann';
import { toBaumannType, toLegacySkinType } from '@/types/baumann';
import { deriveConcernsFromAxes } from '@/config/baumann-types';
import BaumannQuiz from '@/components/quiz/BaumannQuiz';
import BaumannAxisSelector from '@/components/quiz/BaumannAxisSelector';
import {
  SKIN_CONCERNS,
  PRODUCT_CATEGORIES,
} from '@/config/constants';

export default function ProfileSetupPage() {
  const router = useRouter();
  const { skinProfile, setSkinProfile, hasCompletedQuiz } = useUserPreferences();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Profile mode: 'quiz' = Baumann quiz, 'manual' = legacy 5-type, 'additional' = post-quiz extra info
  const [profileMode, setProfileMode] = useState<'quiz' | 'manual' | 'additional'>('quiz');

  // Baumann quiz results (set after quiz completion)
  const [baumannType, setBaumannType] = useState<BaumannSkinType | null>(null);
  const [baumannAxes, setBaumannAxes] = useState<BaumannAxes | null>(null);
  const [baumannAnswers, setBaumannAnswers] = useState<BaumannQuizAnswers | null>(null);

  // Manual mode axes state
  const [manualAxes, setManualAxes] = useState<Partial<BaumannAxes>>({});

  // Form state
  const [skinType, setSkinType] = useState<SkinType | ''>('');
  const [concerns, setConcerns] = useState<string[]>([]);
  const [currentRoutine, setCurrentRoutine] = useState<string[]>([]);
  const [allergies, setAllergies] = useState('');

  // 이미 프로필이 있으면 채팅으로 이동
  useEffect(() => {
    if (hasCompletedQuiz) {
      router.push('/chat');
      return;
    }
    setIsLoading(false);
  }, [hasCompletedQuiz, router]);

  // 페이지 이탈 시 경고
  useEffect(() => {
    const hasUnsavedData = !!baumannType || !!skinType;
    if (!hasUnsavedData) return;

    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [baumannType, skinType]);

  const toggleConcern = (value: string) => {
    setConcerns(prev =>
      prev.includes(value)
        ? prev.filter(c => c !== value)
        : [...prev, value]
    );
  };

  const toggleRoutineItem = (value: string) => {
    setCurrentRoutine(prev =>
      prev.includes(value)
        ? prev.filter(r => r !== value)
        : [...prev, value]
    );
  };

  // Handle Baumann quiz completion
  const handleQuizComplete = useCallback((result: {
    baumannType: BaumannSkinType;
    axes: BaumannAxes;
    answers: BaumannQuizAnswers;
    derivedConcerns: string[];
  }) => {
    setBaumannType(result.baumannType);
    setBaumannAxes(result.axes);
    setBaumannAnswers(result.answers);

    // Auto-set legacy skin type from Baumann axes
    const legacyType = toLegacySkinType(result.axes);
    setSkinType(legacyType);

    // Auto-set concerns from quiz result
    setConcerns(result.derivedConcerns);

    // Move to additional info step
    setProfileMode('additional');
  }, []);

  // Handle skip quiz -> manual mode
  const handleSkipQuiz = useCallback(() => {
    setProfileMode('manual');
  }, []);

  // Handle manual axis selection -> auto-derive Baumann type, legacy type, concerns
  const handleManualAxesChange = useCallback((newAxes: Partial<BaumannAxes>) => {
    setManualAxes(newAxes);

    const allSelected = newAxes.hydration && newAxes.sensitivity && newAxes.pigmentation && newAxes.wrinkle;
    if (allSelected) {
      const fullAxes = newAxes as BaumannAxes;
      setBaumannType(toBaumannType(fullAxes));
      setBaumannAxes(fullAxes);
      setSkinType(toLegacySkinType(fullAxes));
      setConcerns(deriveConcernsFromAxes(fullAxes));
    } else {
      setBaumannType(null);
      setBaumannAxes(null);
      setSkinType('');
      setConcerns([]);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!skinType) return;

    setError('');

    try {
      // localStorage에 피부 프로필 저장
      setSkinProfile({
        baumannType: baumannType || undefined,
        baumannAxes: baumannAxes || undefined,
        concerns,
        allergies: allergies.split(',').map(a => a.trim()).filter(Boolean),
        completedQuiz: true,
      });

      // 저장 후 채팅으로 이동
      router.push('/chat');
    } catch (err) {
      console.error('Error saving profile:', err);
      setError('Failed to save your profile. Please try again.');
    }
  };

  const handleSkipManual = () => {
    router.push('/');
  };

  const handleBrowseShop = () => {
    if (!skinType) {
      router.push('/shop');
      return;
    }

    // 프로필 저장 후 쇼핑으로
    setSkinProfile({
      baumannType: baumannType || undefined,
      baumannAxes: baumannAxes || undefined,
      concerns,
      allergies: allergies.split(',').map(a => a.trim()).filter(Boolean),
      completedQuiz: true,
    });

    router.push('/shop');
  };

  const isValid = !!skinType && !!baumannType;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-surface">
        <div className="w-8 h-8 border-2 border-[#f4258c]/20 border-t-[#f4258c] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background to-surface">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 px-4 md:px-8 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Welcome Message */}
          <div className="text-center mb-8 relative">
            <span className="absolute top-0 right-0 text-sm text-muted bg-card/50 px-3 py-1 rounded-full border border-border">
              {profileMode === 'quiz' ? 'Step 1 of 2' : profileMode === 'additional' ? 'Step 2 of 2' : 'Step 1 of 1'}
            </span>

            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#f4258c]/10 rounded-full mb-4">
              <span className="material-symbols-outlined text-primary text-3xl">face_retouching_natural</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Let&apos;s personalize your K-Beauty journey!
            </h2>
            <p className="text-muted">
              {profileMode === 'quiz'
                ? 'Take a quick quiz to discover your exact skin type'
                : profileMode === 'additional'
                  ? 'Great! Now tell us a bit more about your skin'
                  : 'Tell us about your skin so we can recommend the perfect products for you'}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">error</span>
              {error}
            </div>
          )}

          {/* -- Quiz Mode -- */}
          {profileMode === 'quiz' && (
            <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden p-6 md:p-8">
              <BaumannQuiz
                onComplete={handleQuizComplete}
                onSkip={handleSkipQuiz}
              />
            </div>
          )}

          {/* -- Additional Info (post-quiz) -- */}
          {profileMode === 'additional' && (
            <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
              {/* Baumann type badge */}
              {baumannType && (
                <div className="px-6 md:px-8 pt-6 md:pt-8 pb-4 border-b border-border bg-gradient-to-r from-[#f4258c]/5 to-surface">
                  <div className="flex items-center gap-3">
                    <div className="h-10 px-3 rounded-xl bg-gradient-to-br from-[#f4258c] to-[#9c4973] flex items-center justify-center text-white text-sm font-black tracking-wider shadow-md">
                      {baumannType}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Your Baumann Skin Type</p>
                      <p className="text-xs text-muted">
                        {skinType} skin — {concerns.length > 0 ? concerns.join(', ') : 'No specific concerns'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
                {/* Auto-derived concerns (editable) */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-4">
                    Your skin concerns{' '}
                    <span className="text-muted text-xs font-normal">(auto-detected from quiz — adjust if needed)</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {SKIN_CONCERNS.map(concern => (
                      <button
                        key={concern.value}
                        type="button"
                        onClick={() => toggleConcern(concern.value)}
                        className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm transition-all ${concerns.includes(concern.value)
                          ? 'border-primary bg-[#f4258c]/10 text-primary'
                          : 'border-border bg-card text-foreground hover:border-[#f4258c]/50'
                          }`}
                      >
                        <span className="material-symbols-outlined text-[18px]">{concern.icon}</span>
                        {concern.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Allergies */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-4">
                    Any allergies or ingredients to avoid?{' '}
                    <span className="text-muted text-xs font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    placeholder="e.g., fragrance, alcohol, retinol"
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-card text-foreground placeholder:text-muted focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Current Routine */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-4">
                    What products are you currently using?{' '}
                    <span className="text-muted text-xs font-normal">(optional)</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {PRODUCT_CATEGORIES.map(category => (
                      <button
                        key={category.value}
                        type="button"
                        onClick={() => toggleRoutineItem(category.value)}
                        className={`px-4 py-3 rounded-xl border-2 text-sm transition-all ${currentRoutine.includes(category.value)
                          ? 'border-primary bg-[#f4258c]/10 text-primary'
                          : 'border-border bg-card text-foreground hover:border-[#f4258c]/50'
                          }`}
                      >
                        {category.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    type="button"
                    onClick={handleBrowseShop}
                    className="flex-1 py-4 rounded-xl border-2 border-border text-muted font-medium hover:bg-surface transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[20px]">storefront</span>
                    Browse Shop
                  </button>
                  <button
                    type="submit"
                    disabled={!isValid}
                    className={`flex-1 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${isValid
                      ? 'bg-primary text-white hover:bg-primary-hover shadow-lg shadow-[#f4258c]/25'
                      : 'bg-border text-muted cursor-not-allowed'
                      }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                    Start Consultation
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* -- Manual Mode (Baumann 4-axis selector) -- */}
          {profileMode === 'manual' && (
            <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
              <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
                {/* Baumann 4-Axis Selector */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-1">
                    Select your skin characteristics <span className="text-primary">*</span>
                  </label>
                  <p className="text-xs text-muted mb-4">
                    Choose one option per axis to determine your Baumann skin type
                  </p>
                  <BaumannAxisSelector axes={manualAxes} onChange={handleManualAxesChange} />
                  {/* Link to quiz */}
                  <button
                    type="button"
                    onClick={() => setProfileMode('quiz')}
                    className="mt-3 text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-base">quiz</span>
                    Not sure? Take the Baumann Skin Type Quiz
                  </button>
                </div>

                {/* Skin Concerns */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-4">
                    What are your main concerns?{' '}
                    <span className="text-muted text-xs font-normal">(select all that apply)</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {SKIN_CONCERNS.map(concern => (
                      <button
                        key={concern.value}
                        type="button"
                        onClick={() => toggleConcern(concern.value)}
                        className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm transition-all ${concerns.includes(concern.value)
                          ? 'border-primary bg-[#f4258c]/10 text-primary'
                          : 'border-border bg-card text-foreground hover:border-[#f4258c]/50'
                          }`}
                      >
                        <span className="material-symbols-outlined text-[18px]">{concern.icon}</span>
                        {concern.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Current Routine */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-4">
                    What products are you currently using?{' '}
                    <span className="text-muted text-xs font-normal">(optional)</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {PRODUCT_CATEGORIES.map(category => (
                      <button
                        key={category.value}
                        type="button"
                        onClick={() => toggleRoutineItem(category.value)}
                        className={`px-4 py-3 rounded-xl border-2 text-sm transition-all ${currentRoutine.includes(category.value)
                          ? 'border-primary bg-[#f4258c]/10 text-primary'
                          : 'border-border bg-card text-foreground hover:border-[#f4258c]/50'
                          }`}
                      >
                        {category.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Allergies */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-4">
                    Any allergies or ingredients to avoid?{' '}
                    <span className="text-muted text-xs font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    placeholder="e.g., fragrance, alcohol, retinol"
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-card text-foreground placeholder:text-muted focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    type="button"
                    onClick={handleSkipManual}
                    className="flex-1 py-4 rounded-xl border-2 border-border text-muted font-medium hover:bg-surface transition-colors"
                  >
                    Skip for now
                  </button>
                  <button
                    type="submit"
                    disabled={!isValid}
                    className={`flex-1 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${isValid
                      ? 'bg-primary text-white hover:bg-primary-hover shadow-lg shadow-[#f4258c]/25'
                      : 'bg-border text-muted cursor-not-allowed'
                      }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                    Start Consultation
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Footer Note */}
          <p className="text-center text-sm text-muted mt-6">
            You can always update your profile later in Settings
          </p>
        </div>
      </main>
    </div>
  );
}
