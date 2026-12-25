import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TOTAL_QUESTIONS } from '../data/questions';
import { calculateQuizResult, countAnsweredQuestions } from '../domain/scoringEngine';
import {
  findFirstUnansweredIndex,
  INITIAL_SESSION,
  sanitizeRestoredSession,
} from '../domain/sessionGuard';
import {
  getSessionItem,
  removeSessionItem,
  SESSION_STORAGE_KEY,
  setSessionItem,
} from '../lib/storage';
import { captureUTMParams, getStoredUTMParams, trackEvent } from '../lib/tracking';
import type { EducationLevel, LearningStyle, QuizResult, QuizSessionState } from '../types/quiz';

const ANALYZING_DURATION_MS = 1200;

export function useQuizFlow() {
  const [session, setSession] = useState<QuizSessionState>(() =>
    sanitizeRestoredSession(getSessionItem<QuizSessionState>(SESSION_STORAGE_KEY)),
  );

  const pageViewFiredRef = useRef(false);
  const resultViewFiredRef = useRef(false);
  const prevStepRef = useRef(session.step);

  const answeredCount = useMemo(() => countAnsweredQuestions(session.answers), [session.answers]);
  const allAnswered = answeredCount === TOTAL_QUESTIONS;

  const result: QuizResult | null = useMemo(() => {
    if (!allAnswered || !session.leadData) return null;
    return calculateQuizResult(session.answers);
  }, [allAnswered, session.answers, session.leadData]);

  // Capture UTM & fire PageView sekali saat mount (aman dari StrictMode double-effect)
  useEffect(() => {
    if (pageViewFiredRef.current) return;
    pageViewFiredRef.current = true;
    const utm = captureUTMParams();
    trackEvent('PageView', Object.keys(utm).length > 0 ? { ...utm } : {});
  }, []);

  // Sinkronisasi state sesi ke sessionStorage
  useEffect(() => {
    setSessionItem(SESSION_STORAGE_KEY, session);
  }, [session]);

  // Update judul tab browser secara dinamis sesuai tahap kuis
  useEffect(() => {
    switch (session.step) {
      case 'quiz':
        document.title = `Soal ${session.currentQuestionIndex + 1}/${TOTAL_QUESTIONS} — BelajarPas`;
        break;
      case 'lead':
        document.title = 'Buka Hasil — BelajarPas';
        break;
      case 'analyzing':
        document.title = 'Menyusun Hasil... — BelajarPas';
        break;
      case 'result':
        document.title = 'Hasil Gaya Belajar — BelajarPas';
        break;
      default:
        document.title = 'BelajarPas — Kuis Gaya Belajar';
    }
  }, [session.step, session.currentQuestionIndex]);

  // Scroll halus ke atas ketika berpindah layar utama
  useEffect(() => {
    if (prevStepRef.current !== session.step) {
      prevStepRef.current = session.step;
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [session.step]);

  // Guard state machine: pastikan step 'result' hanya terbuka jika 8 soal & lead terisi
  useEffect(() => {
    if (
      (session.step === 'result' || session.step === 'analyzing') &&
      (!allAnswered || !session.leadData)
    ) {
      setSession((prev) => ({
        ...prev,
        step: allAnswered ? 'lead' : 'quiz',
      }));
    }
  }, [session.step, allAnswered, session.leadData]);

  // Transisi layar analyzing (~1,2 detik) menuju result
  useEffect(() => {
    if (session.step !== 'analyzing') return;

    const timerId = window.setTimeout(() => {
      setSession((prev) => {
        if (prev.step !== 'analyzing') return prev;
        return { ...prev, step: 'result' };
      });
    }, ANALYZING_DURATION_MS);

    return () => window.clearTimeout(timerId);
  }, [session.step]);

  // Trigger custom event QuizResultViewed sekali saat halaman hasil tampil
  useEffect(() => {
    if (session.step !== 'result' || !result) return;
    if (resultViewFiredRef.current) return;

    resultViewFiredRef.current = true;
    const utm = getStoredUTMParams();
    const payload: Record<string, unknown> = {
      primary_style: result.primaryStyle,
    };
    if (utm.utm_source) {
      payload.utm_source = utm.utm_source;
    }
    trackEvent('QuizResultViewed', payload, { isCustom: true });
  }, [session.step, result]);

  const startQuiz = useCallback(() => {
    setSession((prev) => {
      const currentAnswered = countAnsweredQuestions(prev.answers);
      trackEvent('ViewContent', {
        content_name: 'BelajarPas Quiz Start',
        resumed: currentAnswered > 0,
      });

      if (currentAnswered === TOTAL_QUESTIONS) {
        return {
          ...prev,
          step: prev.leadData ? 'result' : 'lead',
        };
      }

      if (currentAnswered > 0) {
        return {
          ...prev,
          step: 'quiz',
          currentQuestionIndex: findFirstUnansweredIndex(prev.answers),
        };
      }

      return {
        ...prev,
        step: 'quiz',
        currentQuestionIndex: 0,
      };
    });
  }, []);

  const selectAnswer = useCallback((questionId: number, style: LearningStyle) => {
    setSession((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: style,
      },
    }));
  }, []);

  const goToNextQuestion = useCallback(() => {
    setSession((prev) => {
      if (prev.currentQuestionIndex < TOTAL_QUESTIONS - 1) {
        return {
          ...prev,
          currentQuestionIndex: prev.currentQuestionIndex + 1,
        };
      }
      if (countAnsweredQuestions(prev.answers) === TOTAL_QUESTIONS) {
        trackEvent('QuizCompleted', { total_questions: TOTAL_QUESTIONS }, { isCustom: true });
        return {
          ...prev,
          step: 'lead',
        };
      }
      return prev;
    });
  }, []);

  const goToPreviousQuestion = useCallback(() => {
    setSession((prev) => {
      if (prev.currentQuestionIndex > 0) {
        return {
          ...prev,
          currentQuestionIndex: prev.currentQuestionIndex - 1,
        };
      }
      return {
        ...prev,
        step: 'intro',
      };
    });
  }, []);

  const jumpToQuestion = useCallback((targetIndex: number) => {
    setSession((prev) => {
      const maxReachable = findFirstUnansweredIndex(prev.answers);
      if (targetIndex < 0 || targetIndex > maxReachable) {
        return prev;
      }
      return {
        ...prev,
        step: 'quiz',
        currentQuestionIndex: targetIndex,
      };
    });
  }, []);

  const backToLastQuestion = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      step: 'quiz',
      currentQuestionIndex: TOTAL_QUESTIONS - 1,
    }));
  }, []);

  const submitLead = useCallback((name: string, email: string, educationLevel?: EducationLevel) => {
    const utm = getStoredUTMParams();
    // Privasi: tidak mengirim raw nama atau email ke payload tracking publik
    const leadPayload: Record<string, unknown> = {
      content_name: 'BelajarPas Lead Form',
      ...utm,
    };
    if (educationLevel) {
      leadPayload.education_level = educationLevel;
    }
    trackEvent('Lead', leadPayload);

    resultViewFiredRef.current = false;

    setSession((prev) => ({
      ...prev,
      leadData: {
        name,
        email,
        ...(educationLevel ? { educationLevel } : {}),
        submittedAt: new Date().toISOString(),
      },
      step: 'analyzing',
    }));
  }, []);

  const toggleCheckedTip = useCallback((tip: string) => {
    setSession((prev) => {
      const exists = prev.checkedTips.includes(tip);
      return {
        ...prev,
        checkedTips: exists
          ? prev.checkedTips.filter((item) => item !== tip)
          : [...prev.checkedTips, tip],
      };
    });
  }, []);

  const resetQuiz = useCallback((options?: { trackRetake?: boolean }) => {
    if (options?.trackRetake) {
      trackEvent('QuizRetaken', {}, { isCustom: true });
    }
    removeSessionItem(SESSION_STORAGE_KEY);
    resultViewFiredRef.current = false;
    setSession(INITIAL_SESSION);
  }, []);

  return {
    step: session.step,
    currentQuestionIndex: session.currentQuestionIndex,
    answers: session.answers,
    leadData: session.leadData,
    checkedTips: session.checkedTips,
    result,
    answeredCount,
    totalQuestions: TOTAL_QUESTIONS,
    startQuiz,
    selectAnswer,
    goToNextQuestion,
    goToPreviousQuestion,
    jumpToQuestion,
    backToLastQuestion,
    submitLead,
    toggleCheckedTip,
    resetQuiz,
  };
}
