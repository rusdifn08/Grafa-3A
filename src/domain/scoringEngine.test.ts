import { describe, expect, it } from 'vitest';
import type { LearningStyle, QuizAnswers } from '../types/quiz';
import { calculateQuizResult } from './scoringEngine';

function buildAnswers(values: LearningStyle[]): QuizAnswers {
  const answers: QuizAnswers = {};
  values.forEach((style, index) => {
    answers[index + 1] = style;
  });
  return answers;
}

function sumPercentages(result: ReturnType<typeof calculateQuizResult>): number {
  return (
    result.breakdown.visual.percentage +
    result.breakdown.auditori.percentage +
    result.breakdown.kinestetik.percentage
  );
}

describe('calculateQuizResult', () => {
  it('returns 100/0/0 for 8 uniform Visual answers', () => {
    const result = calculateQuizResult(
      buildAnswers(['visual', 'visual', 'visual', 'visual', 'visual', 'visual', 'visual', 'visual']),
    );

    expect(result.primaryStyle).toBe('visual');
    expect(result.secondaryStyle).toBeNull();
    expect(result.isTie).toBe(false);
    expect(result.breakdown.visual).toEqual({ count: 8, percentage: 100 });
    expect(result.breakdown.auditori).toEqual({ count: 0, percentage: 0 });
    expect(result.breakdown.kinestetik).toEqual({ count: 0, percentage: 0 });
  });

  it('returns 100/0/0 for uniform Auditori and Kinestetik answers', () => {
    const auditori = calculateQuizResult(Array(8).fill('auditori').reduce<QuizAnswers>((acc, s, i) => ({ ...acc, [i + 1]: s }), {}));
    const kinestetik = calculateQuizResult(Array(8).fill('kinestetik').reduce<QuizAnswers>((acc, s, i) => ({ ...acc, [i + 1]: s }), {}));

    expect(auditori.primaryStyle).toBe('auditori');
    expect(auditori.breakdown.auditori.percentage).toBe(100);
    expect(kinestetik.primaryStyle).toBe('kinestetik');
    expect(kinestetik.breakdown.kinestetik.percentage).toBe(100);
  });

  it('returns exact 63/25/12 for 5-2-1 distribution (sum = 100)', () => {
    const result = calculateQuizResult(
      buildAnswers(['visual', 'visual', 'visual', 'visual', 'visual', 'auditori', 'auditori', 'kinestetik']),
    );

    expect(result.primaryStyle).toBe('visual');
    expect(result.secondaryStyle).toBeNull();
    expect(result.isTie).toBe(false);
    expect(result.breakdown.visual.percentage).toBe(63);
    expect(result.breakdown.auditori.percentage).toBe(25);
    expect(result.breakdown.kinestetik.percentage).toBe(12);
    expect(sumPercentages(result)).toBe(100);
  });

  it('sets secondaryStyle when top score differs by 1 (4-3-1) with sum 100', () => {
    const result = calculateQuizResult(
      buildAnswers(['auditori', 'auditori', 'auditori', 'auditori', 'visual', 'visual', 'visual', 'kinestetik']),
    );

    expect(result.primaryStyle).toBe('auditori');
    expect(result.secondaryStyle).toBe('visual');
    expect(result.isTie).toBe(false);
    expect(result.breakdown.auditori.percentage).toBe(50);
    expect(result.breakdown.visual.percentage).toBe(38);
    expect(result.breakdown.kinestetik.percentage).toBe(12);
    expect(sumPercentages(result)).toBe(100);
  });

  it('resolves 4-4-0 tie using Q1 priority and outputs 50/50/0', () => {
    const result = calculateQuizResult(
      buildAnswers(['kinestetik', 'visual', 'visual', 'visual', 'visual', 'kinestetik', 'kinestetik', 'kinestetik']),
    );

    expect(result.isTie).toBe(true);
    expect(result.primaryStyle).toBe('kinestetik');
    expect(result.secondaryStyle).toBe('visual');
    expect(result.breakdown.kinestetik.percentage).toBe(50);
    expect(result.breakdown.visual.percentage).toBe(50);
    expect(result.breakdown.auditori.percentage).toBe(0);
    expect(sumPercentages(result)).toBe(100);
  });

  it('resolves 3-3-2 tie using Q1 when Q1 is one of the tied styles', () => {
    const result = calculateQuizResult(
      buildAnswers(['auditori', 'visual', 'visual', 'visual', 'auditori', 'kinestetik', 'auditori', 'kinestetik']),
    );

    expect(result.isTie).toBe(true);
    expect(result.primaryStyle).toBe('auditori');
    expect(result.secondaryStyle).toBe('visual');
    expect(result.breakdown.auditori.percentage).toBe(38);
    expect(result.breakdown.visual.percentage).toBe(37);
    expect(result.breakdown.kinestetik.percentage).toBe(25);
    expect(sumPercentages(result)).toBe(100);
  });

  it('falls through to Q6 when Q1 belongs to the non-tied 2-point style', () => {
    // Q1 = auditori (2 pts), Q6 = kinestetik (3 pts), Q2 = visual (3 pts)
    const result = calculateQuizResult(
      buildAnswers(['auditori', 'visual', 'visual', 'visual', 'kinestetik', 'kinestetik', 'kinestetik', 'auditori']),
    );

    expect(result.isTie).toBe(true);
    expect(result.primaryStyle).toBe('kinestetik');
    expect(result.secondaryStyle).toBe('visual');
    expect(result.breakdown.kinestetik.percentage).toBe(38);
    expect(result.breakdown.visual.percentage).toBe(37);
    expect(result.breakdown.auditori.percentage).toBe(25);
    expect(sumPercentages(result)).toBe(100);
  });

  it('falls through to Q2 when both Q1 and Q6 belong to the non-tied 2-point style', () => {
    // Q1 = auditori, Q6 = auditori (2 pts); Q2 = visual (3 pts), kinestetik (3 pts)
    const result = calculateQuizResult(
      buildAnswers(['auditori', 'visual', 'visual', 'visual', 'kinestetik', 'auditori', 'kinestetik', 'kinestetik']),
    );

    expect(result.isTie).toBe(true);
    expect(result.primaryStyle).toBe('visual');
    expect(result.secondaryStyle).toBe('kinestetik');
    expect(result.breakdown.visual.percentage).toBe(38);
    expect(result.breakdown.kinestetik.percentage).toBe(37);
    expect(result.breakdown.auditori.percentage).toBe(25);
    expect(sumPercentages(result)).toBe(100);
  });
});
