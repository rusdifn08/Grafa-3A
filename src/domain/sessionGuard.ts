import { TOTAL_QUESTIONS } from '../data/questions';
import { countAnsweredQuestions } from './scoringEngine';
import type { AppStep, EducationLevel, LeadData, QuizAnswers, QuizSessionState } from '../types/quiz';

export const INITIAL_SESSION: QuizSessionState = {
  step: 'intro',
  currentQuestionIndex: 0,
  answers: {},
  leadData: null,
  checkedTips: [],
};

function isValidEducationLevel(value: unknown): value is EducationLevel {
  return value === 'sma' || value === 'mahasiswa';
}

export function findFirstUnansweredIndex(answers: QuizAnswers): number {
  for (let id = 1; id <= TOTAL_QUESTIONS; id += 1) {
    const val = answers[id];
    if (val !== 'visual' && val !== 'auditori' && val !== 'kinestetik') {
      return id - 1;
    }
  }
  return TOTAL_QUESTIONS - 1;
}

export function sanitizeRestoredSession(raw: QuizSessionState | null): QuizSessionState {
  if (!raw || typeof raw !== 'object') {
    return INITIAL_SESSION;
  }

  const answers: QuizAnswers = {};
  if (raw.answers && typeof raw.answers === 'object') {
    for (let id = 1; id <= TOTAL_QUESTIONS; id += 1) {
      const value = raw.answers[id];
      if (value === 'visual' || value === 'auditori' || value === 'kinestetik') {
        answers[id] = value;
      }
    }
  }

  const answeredCount = countAnsweredQuestions(answers);
  const allAnswered = answeredCount === TOTAL_QUESTIONS;

  const leadData: LeadData | null =
    raw.leadData &&
    typeof raw.leadData.name === 'string' &&
    raw.leadData.name.trim().length >= 2 &&
    typeof raw.leadData.email === 'string' &&
    raw.leadData.email.includes('@')
      ? {
          name: raw.leadData.name,
          email: raw.leadData.email,
          submittedAt:
            typeof raw.leadData.submittedAt === 'string'
              ? raw.leadData.submittedAt
              : new Date().toISOString(),
          ...(isValidEducationLevel(raw.leadData.educationLevel)
            ? { educationLevel: raw.leadData.educationLevel }
            : {}),
        }
      : null;

  const clampedIndex =
    typeof raw.currentQuestionIndex === 'number' && Number.isFinite(raw.currentQuestionIndex)
      ? Math.max(0, Math.min(TOTAL_QUESTIONS - 1, Math.floor(raw.currentQuestionIndex)))
      : 0;

  const checkedTips = Array.isArray(raw.checkedTips)
    ? raw.checkedTips.filter((item): item is string => typeof item === 'string')
    : [];

  let step: AppStep = 'intro';
  switch (raw.step) {
    case 'quiz':
      step = 'quiz';
      break;
    case 'lead':
      step = allAnswered ? 'lead' : answeredCount > 0 ? 'quiz' : 'intro';
      break;
    case 'analyzing':
    case 'result':
      if (allAnswered && leadData) {
        step = 'result';
      } else if (allAnswered) {
        step = 'lead';
      } else if (answeredCount > 0) {
        step = 'quiz';
      } else {
        step = 'intro';
      }
      break;
    default:
      step = 'intro';
  }

  return {
    step,
    currentQuestionIndex: clampedIndex,
    answers,
    leadData,
    checkedTips,
  };
}
