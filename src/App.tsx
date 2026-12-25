import { useCallback, useRef, useState } from 'react';
import { BookOpenCheck } from 'lucide-react';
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
          showToast('Ringkasan hasil berhasil disalin!');
          return;
        }
      } catch {
        // Lanjut ke fallback execCommand
      }

      const ok = copyTextFallback(summaryText);
      if (ok) {
        showToast('Ringkasan hasil berhasil disalin!');
      } else {
        showToast('Gagal menyalin otomatis. Silakan salin manual dari layar.', 'info');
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
    <div className="min-h-[100dvh] bg-[#FAF9F6] text-[#1C1917]">
      <header className="w-full px-4 pt-4 pb-2 sm:pt-6">
        <div className="mx-auto flex max-w-xl items-center justify-between">
          <div className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-xs">
              <BookOpenCheck className="h-4 w-4" />
            </span>
            <span className="font-[var(--font-heading)] text-base font-extrabold tracking-tight text-[#1C1917]">
              BelajarPas
            </span>
          </div>
          <span className="rounded-full border border-[#E7E5E4] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#57534E]">
            Kuis Gaya Belajar
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-xl px-4 pt-2 pb-10">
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

      <footer className="mx-auto max-w-xl px-4 pb-8 text-center text-xs text-[#57534E]">
        BelajarPas — Kuis Gaya Belajar Interaktif (Simulasi Demo Tugas 3A)
      </footer>

      <Toast toast={toast} onDismiss={dismissToast} />
      <TrackingDebugBadge />
    </div>
  );
}

export default App;
