/**
 * Baumann Skin Type Quiz
 * 6-question quiz to determine user's Baumann 4-letter skin type code
 *
 * Axes:
 * - Hydration (2 questions): D vs O
 * - Sensitivity (1 question): S vs R
 * - Pigmentation (1 question): P vs N
 * - Wrinkle (2 questions): W vs T
 *
 * Each answer is scored 0-4. Axis average >= 2.0 = second option.
 */

import type { BaumannAxes, BaumannQuizAnswers, BaumannSkinType } from '@/types/baumann';
import { toBaumannType } from '@/types/baumann';
import { deriveConcernsFromAxes } from '@/config/baumann-types';

// ============================================
// Quiz question types
// ============================================

export interface QuizOption {
  value: number;       // 0-4 scale
  label: string;       // English label
  description?: string;
}

export interface BaumannQuizQuestion {
  id: string;
  axis: keyof BaumannAxes;
  question: string;
  options: QuizOption[];
}

// ============================================
// 6 Quiz Questions
// ============================================

export const BAUMANN_QUIZ_QUESTIONS: BaumannQuizQuestion[] = [
  // ── Axis 1: Hydration (D vs O) ── 2 questions
  {
    id: 'h1',
    axis: 'hydration',
    question: 'How does your face feel 2-3 hours after washing, without applying any products?',
    options: [
      { value: 0, label: 'Very tight and flaky', description: 'Dry everywhere, uncomfortable' },
      { value: 1, label: 'Slightly tight', description: 'Some dryness, especially on cheeks' },
      { value: 2, label: 'Comfortable', description: 'Neither dry nor oily' },
      { value: 3, label: 'Slightly shiny', description: 'Oil on T-zone (forehead, nose)' },
      { value: 4, label: 'Very oily', description: 'Shiny all over within 1-2 hours' },
    ],
  },
  {
    id: 'h2',
    axis: 'hydration',
    question: 'How often do you need to blot oil or use powder during the day?',
    options: [
      { value: 0, label: 'Never', description: 'My skin stays matte or dry' },
      { value: 2, label: 'Once or twice', description: 'Midday touch-up needed' },
      { value: 4, label: 'Frequently', description: 'Every few hours throughout the day' },
    ],
  },

  // ── Axis 2: Sensitivity (S vs R) ── 1 question
  {
    id: 's1',
    axis: 'sensitivity',
    question: 'How does your skin typically react to new skincare products?',
    options: [
      { value: 0, label: 'No reaction', description: 'I can try almost anything without issues' },
      { value: 2, label: 'Occasional irritation', description: 'Some products cause mild stinging or redness' },
      { value: 4, label: 'Very reactive', description: 'Redness, burning, or breakouts with many products' },
    ],
  },

  // ── Axis 3: Pigmentation (P vs N) ── 1 question
  {
    id: 'p1',
    axis: 'pigmentation',
    question: 'Do you have dark spots, uneven skin tone, or post-acne marks?',
    options: [
      { value: 0, label: 'None', description: 'Even skin tone everywhere' },
      { value: 2, label: 'Some spots', description: 'A few sun spots or post-acne marks' },
      { value: 4, label: 'Significant', description: 'Melasma, many dark spots, or very uneven tone' },
    ],
  },

  // ── Axis 4: Wrinkle (W vs T) ── 2 questions
  {
    id: 'w1',
    axis: 'wrinkle',
    question: 'Do you notice fine lines or wrinkles on your face?',
    options: [
      { value: 0, label: 'None visible', description: 'Smooth, firm skin' },
      { value: 2, label: 'Fine lines', description: 'Around eyes or mouth when I look closely' },
      { value: 4, label: 'Visible wrinkles', description: "Forehead lines, crow's feet, or nasolabial folds" },
    ],
  },
  {
    id: 'w2',
    axis: 'wrinkle',
    question: 'What is your age range?',
    options: [
      { value: 0, label: 'Under 25' },
      { value: 1, label: '25 – 34' },
      { value: 2, label: '35 – 44' },
      { value: 3, label: '45 – 54' },
      { value: 4, label: '55+' },
    ],
  },
];

// ============================================
// Score calculation
// ============================================

/**
 * Calculate Baumann axes from quiz answers.
 *
 * For each axis, average the answer scores:
 * - Average < 2.0 → first option (D, S is flipped — see note, P, W)
 * - Average >= 2.0 → second option (O, R is flipped, N, T)
 *
 * Sensitivity axis is INVERTED:
 * - Low score = resistant (R), can tolerate actives
 * - High score = sensitive (S), reacts to products
 *
 * Note: The quiz asks "how reactive is your skin?"
 * - 0 = not reactive = Resistant (R)
 * - 4 = very reactive = Sensitive (S)
 * So: average >= 2.0 → S (Sensitive)
 */
export function calculateBaumannAxes(answers: BaumannQuizAnswers): BaumannAxes {
  const avg = (arr: number[]) => {
    if (arr.length === 0) return 2.0; // Default to midpoint
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  };

  return {
    hydration: avg(answers.hydration) < 2.0 ? 'D' : 'O',
    sensitivity: avg(answers.sensitivity) >= 2.0 ? 'S' : 'R',
    pigmentation: avg(answers.pigmentation) >= 2.0 ? 'P' : 'N',
    wrinkle: avg(answers.wrinkle) >= 2.0 ? 'W' : 'T',
  };
}

/**
 * Process complete quiz and return full result
 */
export function processQuizResult(answers: BaumannQuizAnswers): {
  baumannType: BaumannSkinType;
  axes: BaumannAxes;
  derivedConcerns: string[];
  axisScores: {
    hydration: number;
    sensitivity: number;
    pigmentation: number;
    wrinkle: number;
  };
} {
  const avg = (arr: number[]) => {
    if (arr.length === 0) return 2.0;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  };

  const axes = calculateBaumannAxes(answers);
  const baumannType = toBaumannType(axes);
  const derivedConcerns = deriveConcernsFromAxes(axes);

  return {
    baumannType,
    axes,
    derivedConcerns,
    axisScores: {
      hydration: avg(answers.hydration),
      sensitivity: avg(answers.sensitivity),
      pigmentation: avg(answers.pigmentation),
      wrinkle: avg(answers.wrinkle),
    },
  };
}

/**
 * Collect quiz answers from individual question responses.
 * Maps question IDs to axis answer arrays.
 */
export function collectQuizAnswers(
  responses: Record<string, number>,
): BaumannQuizAnswers {
  const answers: BaumannQuizAnswers = {
    hydration: [],
    sensitivity: [],
    pigmentation: [],
    wrinkle: [],
  };

  for (const question of BAUMANN_QUIZ_QUESTIONS) {
    const value = responses[question.id];
    if (value !== undefined) {
      answers[question.axis].push(value);
    }
  }

  return answers;
}
