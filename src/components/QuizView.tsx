import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/questions';
import { findFirstUnansweredIndex } from '../domain/sessionGuard';
import type { LearningStyle, QuizAnswers } from '../types/quiz';
import { Button } from './ui/Button';
import { ProgressBar } from './ui/ProgressBar';

interface QuizViewProps {
  questionIndex: number;
  answers: QuizAnswers;
  onSelectAnswer: (questionId: number, style: LearningStyle) => void;
  onNext: () => void;
  onPrevious: () => void;
  onJumpToQuestion: (index: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C'] as const;

export function QuizView({
  questionIndex,
  answers,
  onSelectAnswer,
  onNext,
  onPrevious,
  onJumpToQuestion,
}: QuizViewProps) {
  const question = QUIZ_QUESTIONS[questionIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const selectedStyle = answers[question.id];
  const isLastQuestion = questionIndex === totalQuestions - 1;
  const progressValue = questionIndex + 1;
  const maxReachableIndex = findFirstUnansweredIndex(answers);

  // Pintasan keyboard (A/B/C atau 1/2/3 pilih opsi, Enter lanjut, ArrowLeft kembali)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const key = event.key.toLowerCase();
      if (key === '1' || key === 'a') {
        event.preventDefault();
        onSelectAnswer(question.id, question.options[0].style);
      } else if (key === '2' || key === 'b') {
        event.preventDefault();
        onSelectAnswer(question.id, question.options[1].style);
      } else if (key === '3' || key === 'c') {
        event.preventDefault();
        onSelectAnswer(question.id, question.options[2].style);
      } else if (key === 'enter' && selectedStyle && target?.tagName !== 'BUTTON') {
        event.preventDefault();
        onNext();
      } else if (key === 'arrowleft') {
        event.preventDefault();
        onPrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [question, selectedStyle, onSelectAnswer, onNext, onPrevious]);

  return (
    <section className="animate-fade-slide-in py-1 sm:py-4">
      <div className="mb-4 px-0.5">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#57534E] sm:text-sm">
          <span>
            Pertanyaan {progressValue} dari {totalQuestions}
          </span>
          <span className="tabular-nums text-[#2563EB]">
            {Math.round((progressValue / totalQuestions) * 100)}%
          </span>
        </div>
        <ProgressBar
          value={progressValue}
          max={totalQuestions}
          label={`Progres kuis: pertanyaan ${progressValue} dari ${totalQuestions}`}
        />

        {/* Stepper navigasi 1..8 */}
        <div
          className="mt-3 flex items-center justify-between gap-1.5"
          role="navigation"
          aria-label="Navigasi nomor pertanyaan"
        >
          {QUIZ_QUESTIONS.map((item, idx) => {
            const isAnswered = Boolean(answers[item.id]);
            const isCurrent = idx === questionIndex;
            const isReachable = idx <= maxReachableIndex;

            return (
              <button
                key={item.id}
                type="button"
                disabled={!isReachable}
                onClick={() => onJumpToQuestion(idx)}
                aria-label={`Pertanyaan ${item.id}${isAnswered ? ' (sudah dijawab)' : ''}`}
                aria-current={isCurrent ? 'step' : undefined}
                className={[
                  'flex h-7 flex-1 cursor-pointer items-center justify-center rounded-lg border text-[11px] font-bold transition-all',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]',
                  'disabled:cursor-not-allowed',
                  isCurrent
                    ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-xs'
                    : isAnswered
                      ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE]'
                      : 'border-[#E7E5E4] bg-white text-[#A8A29E]',
                ].join(' ')}
              >
                {item.id}
              </button>
            );
          })}
        </div>
      </div>

      <article
        key={question.id}
        className="animate-fade-slide-in rounded-3xl border border-[#E7E5E4] bg-white p-5 shadow-[0_2px_12px_rgba(28,25,23,0.04)] sm:p-7"
      >
        <div className="mb-3 inline-flex items-center rounded-full border border-[#E7E5E4] bg-[#FAF9F6] px-3 py-1 text-xs font-semibold text-[#57534E]">
          {question.contextTag}
        </div>

        <h2 className="text-lg leading-snug font-bold text-[#1C1917] sm:text-[1.35rem]">
          {question.question}
        </h2>

        <div className="mt-5 flex flex-col gap-3" role="radiogroup" aria-label={question.question}>
          {question.options.map((option, idx) => {
            const isSelected = selectedStyle === option.style;
            const letter = OPTION_LETTERS[idx];

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectAnswer(question.id, option.style)}
                className={[
                  'group flex min-h-[60px] w-full cursor-pointer items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-150',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-white',
                  isSelected
                    ? 'border-[#2563EB] bg-[#EFF6FF] shadow-[0_0_0_1px_#2563EB]'
                    : 'border-[#E7E5E4] bg-white hover:border-[#BFDBFE] hover:bg-[#FAF9F6]',
                ].join(' ')}
              >
                <span
                  className={[
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors',
                    isSelected
                      ? 'border-[#2563EB] bg-[#2563EB] text-white'
                      : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E] group-hover:border-[#93C5FD] group-hover:text-[#1D4ED8]',
                  ].join(' ')}
                >
                  {letter}
                </span>

                <span
                  className={[
                    'flex-1 text-sm leading-relaxed sm:text-[15px]',
                    isSelected ? 'font-medium text-[#1E3A8A]' : 'text-[#1C1917]',
                  ].join(' ')}
                >
                  {option.label}
                </span>

                <span
                  className={[
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all',
                    isSelected
                      ? 'border-[#2563EB] bg-[#2563EB] text-white'
                      : 'border-[#D6D3D1] bg-white text-transparent',
                  ].join(' ')}
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E7E5E4] pt-5">
          <Button variant="secondary" onClick={onPrevious}>
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </Button>

          <Button onClick={onNext} disabled={!selectedStyle} className="min-w-[132px]">
            <span>{isLastQuestion ? 'Selesai' : 'Lanjut'}</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <p className="mt-4 hidden items-center justify-center gap-2 text-[11px] text-[#78716C] sm:flex">
          <span>
            Pintasan keyboard:{' '}
            <kbd className="rounded border border-[#E7E5E4] bg-[#FAF9F6] px-1.5 py-0.5 font-mono text-[10px] text-[#57534E]">
              A/B/C
            </kbd>{' '}
            atau{' '}
            <kbd className="rounded border border-[#E7E5E4] bg-[#FAF9F6] px-1.5 py-0.5 font-mono text-[10px] text-[#57534E]">
              1-3
            </kbd>{' '}
            pilih opsi •{' '}
            <kbd className="rounded border border-[#E7E5E4] bg-[#FAF9F6] px-1.5 py-0.5 font-mono text-[10px] text-[#57534E]">
              Enter
            </kbd>{' '}
            lanjut
          </span>
        </p>
      </article>
    </section>
  );
}
