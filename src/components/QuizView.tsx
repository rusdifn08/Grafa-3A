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
    <section className="animate-fade-slide-in flex flex-col gap-5">
      <div>
        <div className="mb-2 flex items-center justify-between font-mono text-xs tabular-nums text-[#57534E]">
          <span>
            Soal {String(progressValue).padStart(2, '0')} /{' '}
            {String(totalQuestions).padStart(2, '0')}
          </span>
          <span className="text-[#1D4ED8]">
            {Math.round((progressValue / totalQuestions) * 100)}%
          </span>
        </div>

        <ProgressBar
          value={progressValue}
          max={totalQuestions}
          label={`Progres kuis: pertanyaan ${progressValue} dari ${totalQuestions}`}
          trackClassName="bg-[#1C1917]/10"
          barClassName="bg-[#1D4ED8]"
        />

        {/* Stepper navigasi 1..8 */}
        <div
          className="mt-3 grid grid-cols-8 gap-2"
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
                  'flex h-8 cursor-pointer items-center justify-center rounded-lg border font-mono text-xs font-medium tabular-nums',
                  'transition-[background-color,border-color,color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]',
                  'disabled:cursor-not-allowed',
                  isCurrent
                    ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                    : isAnswered
                      ? 'border-[#1D4ED8]/25 bg-[#F2F6FC] text-[#1D4ED8] hover:border-[#1D4ED8]/50'
                      : 'border-[#1C1917]/10 bg-white text-[#78716C]',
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
        className="animate-fade-slide-in rounded-2xl border border-[#1C1917]/10 bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)]"
      >
        <p className="text-xs font-medium text-[#78716C]">{question.contextTag}</p>

        <h2 className="font-display mt-2 text-[22px] leading-[1.3] text-[#1C1917] sm:text-[26px]">
          {question.question}
        </h2>

        <div className="mt-6 flex flex-col gap-3" role="radiogroup" aria-label={question.question}>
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
                  'group flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border p-4 text-left',
                  'transition-[background-color,border-color,color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:ring-offset-white',
                  isSelected
                    ? 'border-[#1D4ED8] bg-[#F2F6FC]'
                    : 'border-[#1C1917]/10 bg-white hover:border-[#1C1917]/25 hover:bg-[#F8F6F1]',
                ].join(' ')}
              >
                <span
                  className={[
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-medium',
                    'transition-colors duration-150',
                    isSelected
                      ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                      : 'border-[#1C1917]/12 bg-[#F8F6F1] text-[#57534E] group-hover:text-[#1C1917]',
                  ].join(' ')}
                >
                  {letter}
                </span>

                <span
                  className={[
                    'flex-1 text-sm leading-relaxed',
                    isSelected ? 'font-medium text-[#1C1917]' : 'text-[#1C1917]',
                  ].join(' ')}
                >
                  {option.label}
                </span>

                <span
                  className={[
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-md',
                    isSelected ? 'text-[#1D4ED8]' : 'text-transparent',
                  ].join(' ')}
                  aria-hidden="true"
                >
                  <Check className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#1C1917]/8 pt-5">
          <Button variant="secondary" onClick={onPrevious}>
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Kembali</span>
          </Button>

          <Button onClick={onNext} disabled={!selectedStyle} className="min-w-[128px]">
            <span>{isLastQuestion ? 'Selesai' : 'Lanjut'}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Button>
        </div>

        <p className="mt-4 hidden items-center justify-center gap-2 text-xs text-[#78716C] sm:flex">
          <kbd className="rounded border border-[#1C1917]/12 bg-[#F8F6F1] px-1.5 py-0.5 font-mono text-[11px] text-[#57534E]">
            A
          </kbd>
          <kbd className="rounded border border-[#1C1917]/12 bg-[#F8F6F1] px-1.5 py-0.5 font-mono text-[11px] text-[#57534E]">
            B
          </kbd>
          <kbd className="rounded border border-[#1C1917]/12 bg-[#F8F6F1] px-1.5 py-0.5 font-mono text-[11px] text-[#57534E]">
            C
          </kbd>
          <span>pilih</span>
          <span aria-hidden="true">·</span>
          <kbd className="rounded border border-[#1C1917]/12 bg-[#F8F6F1] px-1.5 py-0.5 font-mono text-[11px] text-[#57534E]">
            Enter
          </kbd>
          <span>lanjut</span>
        </p>
      </article>
    </section>
  );
}
