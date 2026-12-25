import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  Copy,
  Download,
  MessageCircle,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { LEARNING_STYLE_PROFILES, LEARNING_STYLE_THEMES } from '../data/learningStyles';
import { QUIZ_QUESTIONS } from '../data/questions';
import {
  buildWhatsAppShareUrl,
  formatShareSummary,
  getCombinationInsight,
  getEducationLevelLabel,
} from '../domain/resultFormatter';
import { downloadResultCardPng } from '../lib/resultCardGenerator';
import type { LeadData, LearningStyle, QuizAnswers, QuizResult } from '../types/quiz';
import { PromoCard } from './PromoCard';
import { PromoModal } from './PromoModal';
import { Button } from './ui/Button';
import { InkUnderline } from './ui/InkUnderline';
import { ProgressBar } from './ui/ProgressBar';

interface ResultViewProps {
  leadData: LeadData;
  answers: QuizAnswers;
  result: QuizResult;
  checkedTips: string[];
  onToggleTip: (tip: string) => void;
  onCopySummary: (summaryText: string) => void;
  onShareEvent: (method: 'copy' | 'whatsapp' | 'download_card' | 'native_share') => void;
  onPromoClick: (offerTitle: string) => void;
  onRetake: () => void;
  onNotify: (text: string, tone?: 'success' | 'info') => void;
}

const BREAKDOWN_ORDER: LearningStyle[] = ['visual', 'auditori', 'kinestetik'];

export function ResultView({
  leadData,
  answers,
  result,
  checkedTips,
  onToggleTip,
  onCopySummary,
  onShareEvent,
  onPromoClick,
  onRetake,
  onNotify,
}: ResultViewProps) {
  const [barsReady, setBarsReady] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setBarsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const primaryProfile = LEARNING_STYLE_PROFILES[result.primaryStyle];
  const primaryTheme = LEARNING_STYLE_THEMES[result.primaryStyle];
  const secondaryTheme = result.secondaryStyle
    ? LEARNING_STYLE_THEMES[result.secondaryStyle]
    : null;
  const combinationInsight = getCombinationInsight(result.primaryStyle, result.secondaryStyle);
  const educationLabel = getEducationLevelLabel(leadData.educationLevel);

  const summaryText = formatShareSummary(leadData.name, result, leadData.educationLevel);
  const whatsappUrl = buildWhatsAppShareUrl(summaryText);
  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const checkedCount = primaryProfile.tips.filter((tip) => checkedTips.includes(tip)).length;

  const handleDownloadCard = () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      downloadResultCardPng({
        userName: leadData.name,
        result,
        educationLevel: leadData.educationLevel,
      });
      onShareEvent('download_card');
      onNotify('Kartu hasil PNG diunduh');
    } catch {
      onNotify('Gagal membuat kartu PNG di browser ini', 'info');
    } finally {
      window.setTimeout(() => setIsDownloading(false), 400);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: `Profil belajar ${leadData.name} — BelajarPas`,
        text: summaryText,
        url: window.location.origin,
      });
      onShareEvent('native_share');
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      onNotify('Gagal membuka menu bagikan perangkat', 'info');
    }
  };

  const handleCopyClick = () => {
    onCopySummary(summaryText);
    onShareEvent('copy');
  };

  const handleOpenPromo = (offerTitle: string) => {
    onPromoClick(offerTitle);
    setIsPromoModalOpen(true);
  };

  const handleConfirmPromoDemo = (offerTitle: string) => {
    onNotify(`Simulasi demo: "${offerTitle}" tidak dikirim via email`, 'info');
  };

  return (
    <section className="animate-fade-slide-in flex flex-col gap-5 pb-4">
      {/* Moment: Primary Learning Style Card */}
      <article className="rounded-2xl border border-[#1C1917]/10 bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#78716C]">
          <span>Profil belajar · {leadData.name}</span>
          {educationLabel && <span className="font-mono">{educationLabel}</span>}
        </div>

        <div className="mt-4">
          <h1 className="font-display inline-block text-[32px] leading-[1.15] text-[#1C1917] sm:text-[36px]">
            <span>{primaryProfile.title}</span>
            <InkUnderline className="mt-1" color={primaryTheme.accentHex} />
          </h1>
          <p className="mt-3 text-[15px] font-medium text-[#1C1917]">
            {primaryProfile.tagline.replace(/\.$/, '')}
          </p>
        </div>

        {secondaryTheme && (
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#57534E]">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: secondaryTheme.accentHex }}
              aria-hidden="true"
            />
            <span>Kecenderungan pendamping: {secondaryTheme.label}</span>
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-[#57534E]">{primaryProfile.summary}</p>

        {result.isTie && secondaryTheme && (
          <p className="mt-4 rounded-xl bg-[#F3F0E9] px-4 py-3 text-xs leading-relaxed text-[#57534E]">
            Skor tertinggimu seimbang antara {primaryTheme.label} dan {secondaryTheme.label}.
            Sistem menetapkan {primaryTheme.label} sebagai hasil utama berdasarkan jawabanmu pada
            pertanyaan inti cara menangkap dan mengingat materi.
          </p>
        )}

        {combinationInsight && (
          <div className="mt-4 rounded-xl border border-[#1C1917]/8 bg-[#F8F6F1] p-4">
            <p className="text-xs font-medium text-[#1C1917]">{combinationInsight.headline}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#57534E]">
              {combinationInsight.advice}
            </p>
          </div>
        )}
      </article>

      {/* Single-Accent V-A-K Breakdown Chart */}
      <article className="rounded-2xl border border-[#1C1917]/10 bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)]">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-medium text-[#1C1917]">Komposisi skor V-A-K</h2>
          <span className="font-mono text-xs tabular-nums text-[#78716C]">Total 100%</span>
        </div>

        <div className="mt-5 space-y-4">
          {BREAKDOWN_ORDER.map((styleKey) => {
            const theme = LEARNING_STYLE_THEMES[styleKey];
            const score = result.breakdown[styleKey];
            const isPrimary = styleKey === result.primaryStyle;

            return (
              <div key={styleKey}>
                <div className="mb-2 flex items-baseline justify-between text-sm">
                  <div className="flex items-baseline gap-2">
                    <span
                      className={
                        isPrimary ? 'font-medium text-[#1C1917]' : 'font-normal text-[#57534E]'
                      }
                    >
                      {theme.label}
                    </span>
                    {isPrimary && (
                      <span
                        className="font-mono text-xs"
                        style={{ color: primaryTheme.accentHex }}
                      >
                        Utama
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2 font-mono tabular-nums">
                    <span
                      className={
                        isPrimary
                          ? 'text-sm font-medium text-[#1C1917]'
                          : 'text-sm text-[#57534E]'
                      }
                    >
                      {score.percentage}%
                    </span>
                    <span className="text-xs text-[#78716C]">{score.count}/8</span>
                  </div>
                </div>
                <ProgressBar
                  value={barsReady ? score.percentage : 0}
                  max={100}
                  heightClassName="h-2"
                  barClassName={isPrimary ? primaryTheme.barClass : 'bg-[#A8A29E]'}
                  trackClassName="bg-[#F3F0E9]"
                  label={`Skor ${theme.label} ${score.percentage} persen`}
                />
              </div>
            );
          })}
        </div>
      </article>

      {/* Strengths & Interactive Weekly Checklist */}
      <article className="rounded-2xl border border-[#1C1917]/10 bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)]">
        <h2 className="text-base font-medium text-[#1C1917]">Kekuatan utama</h2>
        <ul className="mt-4 space-y-3">
          {primaryProfile.strengths.map((strength) => (
            <li key={strength} className="flex items-start gap-3 text-sm text-[#1C1917]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#57534E]" strokeWidth={1.5} />
              <span className="leading-relaxed">{strength}</span>
            </li>
          ))}
        </ul>

        <div className="my-6 border-t border-[#1C1917]/8" />

        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-medium text-[#1C1917]">Target belajar mingguan</h2>
          <span className="font-mono text-xs tabular-nums text-[#78716C]">
            {checkedCount}/{primaryProfile.tips.length} dipilih
          </span>
        </div>
        <p className="mt-1 text-xs text-[#78716C]">
          Pilih tips yang ingin kamu coba minggu ini
        </p>

        <ol className="mt-4 space-y-2">
          {primaryProfile.tips.map((tip) => {
            const isChecked = checkedTips.includes(tip);
            return (
              <li key={tip}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  onClick={() => onToggleTip(tip)}
                  className={[
                    'flex w-full cursor-pointer items-start gap-3 rounded-xl border p-4 text-left text-sm',
                    'transition-[background-color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isChecked
                      ? 'border-[#1C1917]/20 bg-[#F3F0E9] text-[#1C1917]'
                      : 'border-[#1C1917]/10 bg-white text-[#1C1917] hover:bg-[#F8F6F1]',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                      isChecked
                        ? 'border-transparent text-white'
                        : 'border-[#1C1917]/25 bg-white text-transparent',
                    ].join(' ')}
                    style={isChecked ? { backgroundColor: primaryTheme.accentHex } : undefined}
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3" strokeWidth={2} />
                  </span>
                  <span className="leading-relaxed">{tip}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </article>

      {/* Pitfalls & Recommended Tools (Editorial Hairline List) */}
      <article className="rounded-2xl border border-[#1C1917]/10 bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)]">
        <h2 className="text-base font-medium text-[#1C1917]">Kebiasaan yang sebaiknya dihindari</h2>
        <ul className="mt-4 space-y-3">
          {primaryProfile.avoidPitfalls.map((pitfall) => (
            <li key={pitfall} className="flex items-start gap-3 text-sm text-[#57534E]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#78716C]" strokeWidth={1.5} />
              <span className="leading-relaxed">{pitfall}</span>
            </li>
          ))}
        </ul>

        <div className="my-6 border-t border-[#1C1917]/8" />

        <h2 className="text-base font-medium text-[#1C1917]">Metode dan alat bantu</h2>
        <div className="mt-3 divide-y divide-[#1C1917]/8">
          {primaryProfile.recommendedTools.map((tool) => (
            <div
              key={tool.name}
              className="grid gap-1 py-3 sm:grid-cols-[180px_1fr] sm:items-baseline sm:gap-4"
            >
              <p className="text-sm font-medium text-[#1C1917]">{tool.name}</p>
              <p className="text-xs leading-relaxed text-[#57534E] sm:text-sm">{tool.usage}</p>
            </div>
          ))}
        </div>
      </article>

      {/* Collapsible 8 Answers Summary */}
      <article className="overflow-hidden rounded-2xl border border-[#1C1917]/10 bg-white shadow-[0_2px_12px_rgba(28,25,23,0.04)]">
        <button
          type="button"
          onClick={() => setShowAnswers((prev) => !prev)}
          aria-expanded={showAnswers}
          className="flex min-h-14 w-full cursor-pointer items-center justify-between px-6 py-4 text-left transition-colors hover:bg-[#F8F6F1]"
        >
          <span className="text-sm font-medium text-[#1C1917]">Ringkasan 8 jawaban</span>
          <ChevronDown
            className={`h-4 w-4 text-[#57534E] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showAnswers ? 'rotate-180' : ''
            }`}
            strokeWidth={1.5}
          />
        </button>

        {showAnswers && (
          <div className="border-t border-[#1C1917]/8 px-6 pt-4 pb-6">
            <ol className="space-y-3">
              {QUIZ_QUESTIONS.map((q) => {
                const chosenStyle = answers[q.id];
                const chosenOption = q.options.find((opt) => opt.style === chosenStyle);
                const optionTheme = chosenStyle ? LEARNING_STYLE_THEMES[chosenStyle] : null;

                return (
                  <li key={q.id} className="rounded-xl bg-[#F8F6F1] p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs tabular-nums text-[#78716C]">
                        {String(q.id).padStart(2, '0')} · {q.contextTag}
                      </span>
                      {optionTheme && (
                        <span className="font-mono text-xs text-[#57534E]">
                          {optionTheme.label}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#57534E]">{q.question}</p>
                    <p className="mt-1 text-sm font-medium text-[#1C1917]">
                      {chosenOption?.label ?? '—'}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </article>

      {/* Soft CTA Promo Card */}
      <PromoCard
        styleType={result.primaryStyle}
        offer={primaryProfile.promoOffer}
        onAction={handleOpenPromo}
      />

      {/* Quiet Share & Retake Actions */}
      <div className="flex flex-col gap-3 pt-1">
        <Button size="lg" fullWidth onClick={handleDownloadCard} disabled={isDownloading}>
          <Download className="h-4 w-4" strokeWidth={1.5} />
          <span>{isDownloading ? 'Menyusun kartu PNG' : 'Unduh kartu hasil PNG'}</span>
        </Button>

        <div className={`grid gap-2 ${canNativeShare ? 'grid-cols-3' : 'grid-cols-2'}`}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onShareEvent('whatsapp')}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#1C1917]/12 bg-white px-3 py-2 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#1C1917]/24 hover:bg-[#F3F0E9]"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#57534E]" strokeWidth={1.5} />
            <span>WhatsApp</span>
          </a>

          <Button variant="secondary" onClick={handleCopyClick} className="px-3">
            <Copy className="h-4 w-4 shrink-0 text-[#57534E]" strokeWidth={1.5} />
            <span>Salin</span>
          </Button>

          {canNativeShare && (
            <Button variant="secondary" onClick={handleNativeShare} className="px-3">
              <Share2 className="h-4 w-4 shrink-0 text-[#57534E]" strokeWidth={1.5} />
              <span>Bagikan</span>
            </Button>
          )}
        </div>

        <Button variant="ghost" fullWidth onClick={onRetake}>
          <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
          <span>Ulangi kuis</span>
        </Button>
      </div>

      <PromoModal
        isOpen={isPromoModalOpen}
        styleType={result.primaryStyle}
        offer={primaryProfile.promoOffer}
        userEmail={leadData.email}
        onClose={() => setIsPromoModalOpen(false)}
        onConfirmDemoSend={handleConfirmPromoDemo}
      />
    </section>
  );
}
