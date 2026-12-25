import { describe, expect, it } from 'vitest';
import type { QuizAnswers, QuizSessionState } from '../types/quiz';
import { findFirstUnansweredIndex, sanitizeRestoredSession } from './sessionGuard';

const FULL_ANSWERS: QuizAnswers = {
  1: 'visual',
  2: 'visual',
  3: 'auditori',
  4: 'kinestetik',
  5: 'visual',
  6: 'auditori',
  7: 'kinestetik',
  8: 'visual',
};

describe('findFirstUnansweredIndex', () => {
  it('returns 0 when no questions are answered', () => {
    expect(findFirstUnansweredIndex({})).toBe(0);
  });

  it('returns the index of the first gap', () => {
    expect(findFirstUnansweredIndex({ 1: 'visual', 2: 'auditori', 4: 'kinestetik' })).toBe(2);
  });

  it('returns last index when all 8 questions are answered', () => {
    expect(findFirstUnansweredIndex(FULL_ANSWERS)).toBe(7);
  });
});

describe('sanitizeRestoredSession', () => {
  it('returns initial session for null input', () => {
    const state = sanitizeRestoredSession(null);
    expect(state.step).toBe('intro');
    expect(state.currentQuestionIndex).toBe(0);
    expect(state.answers).toEqual({});
    expect(state.leadData).toBeNull();
    expect(state.checkedTips).toEqual([]);
  });

  it('blocks direct access to result when answers are incomplete', () => {
    const state = sanitizeRestoredSession({
      step: 'result',
      currentQuestionIndex: 7,
      answers: { 1: 'visual', 2: 'auditori' },
      leadData: {
        name: 'Budi',
        email: 'budi@example.com',
        submittedAt: '2026-12-25T00:00:00.000Z',
      },
      checkedTips: [],
    });

    expect(state.step).toBe('quiz');
  });

  it('blocks direct access to result when lead data is missing', () => {
    const state = sanitizeRestoredSession({
      step: 'result',
      currentQuestionIndex: 7,
      answers: FULL_ANSWERS,
      leadData: null,
      checkedTips: [],
    });

    expect(state.step).toBe('lead');
  });

  it('resolves analyzing step safely to result when all answers and lead are valid', () => {
    const state = sanitizeRestoredSession({
      step: 'analyzing',
      currentQuestionIndex: 7,
      answers: FULL_ANSWERS,
      leadData: {
        name: 'Siti Aminah',
        email: 'siti@example.com',
        educationLevel: 'mahasiswa',
        submittedAt: '2026-12-25T00:00:00.000Z',
      },
      checkedTips: ['tip-1'],
    });

    expect(state.step).toBe('result');
    expect(state.leadData?.educationLevel).toBe('mahasiswa');
    expect(state.checkedTips).toEqual(['tip-1']);
  });

  it('filters invalid answers, clamps index, and drops invalid educationLevel', () => {
    const corrupted = {
      step: 'quiz',
      currentQuestionIndex: 99,
      answers: { 1: 'visual', 2: 'invalid-style' },
      leadData: {
        name: 'Rani',
        email: 'rani@example.com',
        educationLevel: 'sd',
        submittedAt: '2026-12-25T00:00:00.000Z',
      },
      checkedTips: ['ok-tip', 123],
    } as unknown as QuizSessionState;

    const state = sanitizeRestoredSession(corrupted);
    expect(state.currentQuestionIndex).toBe(7);
    expect(state.answers).toEqual({ 1: 'visual' });
    expect(state.leadData?.educationLevel).toBeUndefined();
    expect(state.checkedTips).toEqual(['ok-tip']);
  });
});
