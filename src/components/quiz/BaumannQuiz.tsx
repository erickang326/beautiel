'use client';

/**
 * BaumannQuiz Component
 * 6-question quiz to determine user's Baumann 16 Skin Type
 *
 * UI Flow:
 * 1. Intro screen with "Start" button
 * 2. One question per screen with progress bar
 * 3. Result screen with 4-letter code + axis breakdown
 */

import React, { useState, useCallback } from 'react';
import type { BaumannSkinType, BaumannAxes, BaumannQuizAnswers } from '@/types/baumann';
import { getBaumannLabel } from '@/types/baumann';
import { BAUMANN_QUIZ_QUESTIONS, collectQuizAnswers, processQuizResult } from '@/config/baumann-quiz';
import { getBaumannTypeInfo, getCareDifficulty } from '@/config/baumann-types';
import { BAUMANN_AXES_LABELS } from '@/config/constants';

// ============================================
// Types
// ============================================

interface BaumannQuizProps {
  onComplete: (result: {
    baumannType: BaumannSkinType;
    axes: BaumannAxes;
    answers: BaumannQuizAnswers;
    derivedConcerns: string[];
  }) => void;
  onSkip?: () => void;
}

type QuizPhase = 'intro' | 'questions' | 'result';

// ============================================
// Component
// ============================================

const BaumannQuiz: React.FC<BaumannQuizProps> = ({ onComplete, onSkip }) => {
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ReturnType<typeof processQuizResult> | null>(null);

  const totalQuestions = BAUMANN_QUIZ_QUESTIONS.length;
  const progress = (currentQuestion / totalQuestions) * 100;

  const handleAnswer = useCallback((questionId: string, value: number) => {
    const newResponses = { ...responses, [questionId]: value };
    setResponses(newResponses);

    if (currentQuestion < totalQuestions - 1) {
      // Next question
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Quiz complete — calculate result
      const answers = collectQuizAnswers(newResponses);
      const quizResult = processQuizResult(answers);
      setResult(quizResult);
      setPhase('result');
    }
  }, [responses, currentQuestion, totalQuestions]);

  const handleBack = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    } else {
      setPhase('intro');
    }
  }, [currentQuestion]);

  const handleConfirmResult = useCallback(() => {
    if (!result) return;
    const answers = collectQuizAnswers(responses);
    onComplete({
      baumannType: result.baumannType,
      axes: result.axes,
      answers,
      derivedConcerns: result.derivedConcerns,
    });
  }, [result, responses, onComplete]);

  // ── Intro Screen ──
  if (phase === 'intro') {
    return (
      <div className="text-center py-8">
        <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-[#f4258c] to-[#9c4973] flex items-center justify-center text-white shadow-xl mb-6">
          <span className="material-symbols-outlined text-4xl">psychology</span>
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Discover Your Skin Type
        </h2>
        <p className="text-muted mb-1 text-sm">
          Based on Dr. Baumann&apos;s 16 Skin Type System
        </p>
        <p className="text-muted mb-8 text-sm max-w-sm mx-auto">
          Answer 6 quick questions to find your exact skin type and get personalized K-Beauty recommendations.
        </p>

        <div className="flex flex-col gap-3 max-w-xs mx-auto">
          <button
            onClick={() => { setPhase('questions'); setCurrentQuestion(0); }}
            className="w-full py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-hover transition-colors shadow-lg shadow-[#f4258c]/25 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-xl">quiz</span>
            Start Quiz (6 questions)
          </button>
          {onSkip && (
            <button
              onClick={onSkip}
              className="w-full py-3 rounded-xl border-2 border-border text-muted font-medium hover:bg-surface transition-colors"
            >
              Skip — choose skin type manually
            </button>
          )}
        </div>

        {/* 4 axis preview */}
        <div className="mt-8 grid grid-cols-2 gap-2 max-w-sm md:max-w-lg mx-auto">
          {[
            { label: BAUMANN_AXES_LABELS.hydration.label, a: BAUMANN_AXES_LABELS.hydration.D.label, b: BAUMANN_AXES_LABELS.hydration.O.label },
            { label: BAUMANN_AXES_LABELS.sensitivity.label, a: BAUMANN_AXES_LABELS.sensitivity.S.label, b: BAUMANN_AXES_LABELS.sensitivity.R.label },
            { label: BAUMANN_AXES_LABELS.pigmentation.label, a: BAUMANN_AXES_LABELS.pigmentation.P.label, b: BAUMANN_AXES_LABELS.pigmentation.N.label },
            { label: BAUMANN_AXES_LABELS.wrinkle.label, a: BAUMANN_AXES_LABELS.wrinkle.W.label, b: BAUMANN_AXES_LABELS.wrinkle.T.label },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-1.5 text-xs text-muted bg-surface/50 rounded-lg px-3 py-2">
              <span className="font-medium text-foreground">{item.label}</span>
              <span className="text-muted">
                {item.a} vs {item.b}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── Question Screen ──
  if (phase === 'questions') {
    const question = BAUMANN_QUIZ_QUESTIONS[currentQuestion];
    const axisLabel = BAUMANN_AXES_LABELS[question.axis].label;
    const selectedValue = responses[question.id];

    return (
      <div className="py-4">
        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={handleBack}
              className="flex items-center gap-1 text-sm text-muted hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              Back
            </button>
            <span className="text-sm text-muted">
              {currentQuestion + 1} / {totalQuestions}
            </span>
          </div>
          <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#f4258c] to-[#9c4973] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Axis badge */}
        <div className="mb-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface text-xs font-medium text-muted">
            <span className="material-symbols-outlined text-sm">tune</span>
            {axisLabel}
          </span>
        </div>

        {/* Question */}
        <h3 className="text-lg font-bold text-foreground mb-6 leading-relaxed">
          {question.question}
        </h3>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(question.id, option.value)}
              className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${
                selectedValue === option.value
                  ? 'border-primary bg-[#f4258c]/10'
                  : 'border-border bg-card hover:border-[#f4258c]/50 hover:shadow-sm'
              }`}
            >
              <span className={`block text-sm font-semibold ${
                selectedValue === option.value ? 'text-primary' : 'text-foreground'
              }`}>
                {option.label}
              </span>
              {option.description && (
                <span className="block text-xs text-muted mt-1">{option.description}</span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ── Result Screen ──
  if (phase === 'result' && result) {
    const typeInfo = getBaumannTypeInfo(result.baumannType);
    const difficulty = getCareDifficulty(result.axes);
    const axes = result.axes;

    const difficultyColors: Record<string, string> = {
      'Easy': 'bg-green-100 text-green-700',
      'Moderate': 'bg-yellow-100 text-yellow-700',
      'Challenging': 'bg-orange-100 text-orange-700',
      'Complex': 'bg-red-100 text-red-700',
    };

    return (
      <div className="py-4">
        {/* Result header */}
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-[#f4258c] to-[#9c4973] flex items-center justify-center text-white shadow-xl mb-4">
            <span className="material-symbols-outlined text-3xl">verified</span>
          </div>
          <p className="text-sm text-muted mb-2">Your Baumann Skin Type is</p>
          <h2 className="text-4xl font-black text-foreground tracking-wider mb-2">
            {result.baumannType}
          </h2>
          <p className="text-sm text-muted">
            {getBaumannLabel(result.baumannType)}
          </p>
        </div>

        {/* 4 axis breakdown */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {[
            { axis: 'hydration' as const, label: BAUMANN_AXES_LABELS.hydration.label, value: axes.hydration, detail: axes.hydration === 'D' ? BAUMANN_AXES_LABELS.hydration.D : BAUMANN_AXES_LABELS.hydration.O },
            { axis: 'sensitivity' as const, label: BAUMANN_AXES_LABELS.sensitivity.label, value: axes.sensitivity, detail: axes.sensitivity === 'S' ? BAUMANN_AXES_LABELS.sensitivity.S : BAUMANN_AXES_LABELS.sensitivity.R },
            { axis: 'pigmentation' as const, label: BAUMANN_AXES_LABELS.pigmentation.label, value: axes.pigmentation, detail: axes.pigmentation === 'P' ? BAUMANN_AXES_LABELS.pigmentation.P : BAUMANN_AXES_LABELS.pigmentation.N },
            { axis: 'wrinkle' as const, label: BAUMANN_AXES_LABELS.wrinkle.label, value: axes.wrinkle, detail: axes.wrinkle === 'W' ? BAUMANN_AXES_LABELS.wrinkle.W : BAUMANN_AXES_LABELS.wrinkle.T },
          ].map(item => (
            <div
              key={item.axis}
              className="flex items-center gap-2.5 px-3 py-3 rounded-xl border-2 border-border bg-card"
            >
              <div
                className="h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${item.detail.color}30` }}
              >
                <span className="material-symbols-outlined text-lg" style={{ color: item.detail.color }}>
                  {item.detail.icon}
                </span>
              </div>
              <div>
                <div className="text-xs text-muted">{item.label}</div>
                <div className="text-sm font-semibold text-foreground">
                  {item.detail.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="bg-surface/50 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${difficultyColors[difficulty] || ''}`}>
              {difficulty} Care
            </span>
          </div>
          <p className="text-sm text-muted leading-relaxed">
            {typeInfo.description}
          </p>
        </div>

        {/* Routine focus */}
        <div className="bg-card rounded-xl border-2 border-border p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary text-lg">science</span>
            <span className="text-sm font-semibold text-foreground">Your Routine Focus</span>
          </div>
          <p className="text-sm text-muted">{typeInfo.routineFocus}</p>
        </div>

        {/* Key ingredients */}
        <div className="bg-card rounded-xl border-2 border-border p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary text-lg">local_pharmacy</span>
            <span className="text-sm font-semibold text-foreground">Key Ingredients for You</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {typeInfo.keyIngredients.slice(0, 6).map(ing => (
              <span
                key={ing}
                className="px-2.5 py-1 rounded-full bg-[#f4258c]/10 text-primary text-xs font-medium"
              >
                {ing}
              </span>
            ))}
          </div>
          {typeInfo.avoidIngredients.length > 0 && (
            <div className="mt-3 pt-3 border-t border-border">
              <span className="text-xs text-muted font-medium">Avoid: </span>
              <span className="text-xs text-muted">
                {typeInfo.avoidIngredients.join(', ')}
              </span>
            </div>
          )}
        </div>

        {/* Derived concerns */}
        {result.derivedConcerns.length > 0 && (
          <div className="mb-6">
            <span className="text-xs text-muted font-medium">Primary Concerns: </span>
            {result.derivedConcerns.map(c => (
              <span key={c} className="inline-block px-2 py-0.5 rounded-full bg-surface text-muted text-xs mr-1 mb-1">
                {c}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handleConfirmResult}
            className="w-full py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-hover transition-colors shadow-lg shadow-[#f4258c]/25 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-xl">check_circle</span>
            Continue with {result.baumannType}
          </button>
          <button
            onClick={() => {
              setPhase('intro');
              setCurrentQuestion(0);
              setResponses({});
              setResult(null);
            }}
            className="w-full py-3 rounded-xl border-2 border-border text-muted font-medium hover:bg-surface transition-colors"
          >
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default BaumannQuiz;
