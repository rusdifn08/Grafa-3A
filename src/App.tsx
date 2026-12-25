import { useCallback, useRef, useState } from 'react';
import { AnalyzingView } from './components/AnalyzingView';
import { IntroView } from './components/IntroView';
import { LeadGateView } from './components/LeadGateView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { TrackingDebugBadge } from './components/TrackingDebugBadge';
import { Toast, type ToastMessage } from './components/ui/Toast';
import { useQuizFlow } from './hooks/useQuizFlow';
import { trackEvent } from './lib/tracking';

function copyTextFallback(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function padTwo(num: number): string {
  return String(num).padStart(2, '0');
}

export function App() {
  const {
    step,
    currentQuestionIndex,
    answers,
    leadData,
    checkedTips,
    result,
    answeredCount,
    totalQuestions,
    startQuiz,
    selectAnswer,
    goToNextQuestion,
    goToPreviousQuestion,
    jumpToQuestion,
    backToLastQuestion,
    submitLead,
    toggleCheckedTip,
    resetQuiz,
  } = useQuizFlow();

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastIdRef = useRef(0);

  const showToast = useCallback((text: string, tone: 'success' | 'info' = 'success') => {
    toastIdRef.current += 1;
    setToast({ id: toastIdRef.current, text, tone });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const handleCopySummary = useCallback(
    async (summaryText: string) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(summaryText);
          showToast('Ringkasan hasil disalin');
          return;
        }
      } catch {
        // Lanjut ke fallback execCommand
      }

      const ok = copyTextFallback(summaryText);
      if (ok) {
        showToast('Ringkasan hasil disalin');
      } else {
        showToast('Gagal menyalin otomatis, silakan salin manual dari layar', 'info');
      }
    },
    [showToast],
  );

  const handleShareEvent = useCallback(
    (method: 'copy' | 'whatsapp' | 'download_card' | 'native_share') => {
      trackEvent(
        'ResultShared',
        {
          method,
          primary_style: result?.primaryStyle ?? 'unknown',
        },
        { isCustom: true },
      );
    },
    [result],
  );

  const handlePromoClick = useCallback(
    (offerTitle: string) => {
      trackEvent(
        'PromoOfferClicked',
        {
          offer_title: offerTitle,
          primary_style: result?.primaryStyle ?? 'unknown',
        },
        { isCustom: true },
      );
    },
    [result],
  );

  return (
    <div className="min-h-[100dvh] bg-[#F8F6F1] text-[#1C1917]">
      <header className="w-full px-4 pt-6 pb-2 sm:px-6 sm:pt-8">
        <div className="mx-auto flex max-w-xl items-center justify-between border-b border-[#1C1917]/10 pb-4">
          <div className="inline-flex items-center gap-2">
            <svg
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#1C1917]"
            >
              <rect
                x="2.25"
                y="1.75"
                width="13.5"
                height="14.5"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <line x1="6" y1="2.25" x2="6" y2="15.75" stroke="#1D4ED8" strokeWidth="1.4" />
              <line
                x1="8.5"
                y1="6.5"
                x2="13"
                y2="6.5"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <line
                x1="8.5"
                y1="9.75"
                x2="13"
                y2="9.75"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-[20px] leading-none font-medium text-[#1C1917]">
              BelajarPas
            </span>
          </div>

          <span className="font-mono text-xs tabular-nums text-[#78716C]">
            {step === 'quiz'
              ? `${padTwo(currentQuestionIndex + 1)} / ${padTwo(totalQuestions)}`
              : 'Kuis gaya belajar'}
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-xl px-4 pt-6 pb-12 sm:px-6">
        {step === 'intro' && (
          <IntroView
            onStart={startQuiz}
            answeredCount={answeredCount}
            totalQuestions={totalQuestions}
            onResetProgress={() => resetQuiz({ trackRetake: true })}
          />
        )}

        {step === 'quiz' && (
          <QuizView
            questionIndex={currentQuestionIndex}
            answers={answers}
            onSelectAnswer={selectAnswer}
            onNext={goToNextQuestion}
            onPrevious={goToPreviousQuestion}
            onJumpToQuestion={jumpToQuestion}
          />
        )}

        {step === 'lead' && (
          <LeadGateView
            onSubmit={submitLead}
            onBack={backToLastQuestion}
            initialName={leadData?.name}
            initialEmail={leadData?.email}
            initialEducationLevel={leadData?.educationLevel}
          />
        )}

        {step === 'analyzing' && <AnalyzingView />}

        {step === 'result' && result && leadData && (
          <ResultView
            leadData={leadData}
            answers={answers}
            result={result}
            checkedTips={checkedTips}
            onToggleTip={toggleCheckedTip}
            onCopySummary={handleCopySummary}
            onShareEvent={handleShareEvent}
            onPromoClick={handlePromoClick}
            onRetake={() => resetQuiz({ trackRetake: true })}
            onNotify={showToast}
          />
        )}
      </main>

      <footer className="mx-auto max-w-xl px-4 pb-8 text-center text-xs text-[#78716C] sm:px-6">
        BelajarPas · Simulasi demo tugas 3A
      </footer>

      <Toast toast={toast} onDismiss={dismissToast} />
      <TrackingDebugBadge />
    </div>
  );
}

export default App;
