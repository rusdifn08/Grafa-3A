import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Eye,
  Hand,
  Headphones,
  MessageCircle,
  RotateCcw,
  Share2,
  Sparkles,
  Wrench,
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

const STYLE_ICONS: Record<LearningStyle, typeof Eye> = {
  visual: Eye,
  auditori: Headphones,
  kinestetik: Hand,
};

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
  const PrimaryIcon = STYLE_ICONS[result.primaryStyle];
  const secondaryTheme = result.secondaryStyle
    ? LEARNING_STYLE_THEMES[result.secondaryStyle]
    : null;
  const combinationInsight = getCombinationInsight(result.primaryStyle, result.secondaryStyle);
  const educationLabel = getEducationLevelLabel(leadData.educationLevel);

  const firstName = leadData.name.trim().split(/\s+/)[0] || leadData.name;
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
      onNotify('Kartu hasil PNG berhasil diunduh!');
    } catch {
      onNotify('Gagal membuat kartu PNG di browser ini.', 'info');
    } finally {
      window.setTimeout(() => setIsDownloading(false), 400);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: `Hasil Gaya Belajar ${firstName} — BelajarPas`,
        text: summaryText,
        url: window.location.origin,
      });
      onShareEvent('native_share');
    } catch (error) {
      // Abaikan jika pengguna membatalkan dialog share
      if (error instanceof DOMException && error.name === 'AbortError') return;
      onNotify('Gagal membuka menu bagikan perangkat.', 'info');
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
    onNotify(`Simulasi demo: "${offerTitle}" tidak benar-benar dikirim via email.`, 'info');
  };

  return (
    <section className="animate-fade-slide-in space-y-4 py-1 pb-6 sm:py-3">
      {/* Kartu Gaya Belajar Dominan */}
      <article
        className={`rounded-3xl border ${primaryTheme.borderClass} bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)] sm:p-8`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-[#57534E]">
            Halo, {firstName}. Ini hasil belajarmu:
          </p>
          {educationLabel && (
            <span className="rounded-full border border-[#E7E5E4] bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-semibold text-[#57534E]">
              {educationLabel}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${primaryTheme.borderClass} ${primaryTheme.bgTintClass} ${primaryTheme.textClass}`}
          >
            <PrimaryIcon className="h-6 w-6" />
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl leading-tight font-extrabold text-[#1C1917] sm:text-3xl">
              {primaryProfile.title}
            </h1>
            <p className={`mt-1 text-sm font-semibold ${primaryTheme.textClass}`}>
              {primaryProfile.tagline}
            </p>
          </div>
        </div>

        {secondaryTheme && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${secondaryTheme.badgeClass}`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Kecenderungan Kuat Pendamping (Kombinasi): {secondaryTheme.label}
            </span>
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
          {primaryProfile.summary}
        </p>

        {result.isTie && secondaryTheme && (
          <p className="mt-3 rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2.5 text-xs leading-relaxed text-[#57534E]">
            Skor tertinggimu seimbang antara <strong>{primaryTheme.label}</strong> dan{' '}
            <strong>{secondaryTheme.label}</strong>. Sistem menetapkan{' '}
            <strong>{primaryTheme.label}</strong> sebagai hasil utama berdasarkan jawabanmu pada
            pertanyaan inti (cara menangkap &amp; mengingat materi).
          </p>
        )}

        {combinationInsight && (
          <div className="mt-4 rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-4">
            <p className="text-xs font-bold text-[#1C1917]">{combinationInsight.headline}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#57534E]">
              {combinationInsight.advice}
            </p>
          </div>
        )}
      </article>

      {/* Grafik Breakdown V / A / K */}
      <article className="rounded-3xl border border-[#E7E5E4] bg-white p-5 shadow-[0_2px_12px_rgba(28,25,23,0.04)] sm:p-6">
        <h2 className="text-base font-bold text-[#1C1917] sm:text-lg">
          Komposisi Kecenderungan Belajarmu
        </h2>

        <div className="mt-4 space-y-4">
          {BREAKDOWN_ORDER.map((styleKey) => {
            const theme = LEARNING_STYLE_THEMES[styleKey];
            const score = result.breakdown[styleKey];
            const Icon = STYLE_ICONS[styleKey];
            const isPrimary = styleKey === result.primaryStyle;

            return (
              <div key={styleKey}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#1C1917]">
                    <Icon className={`h-4 w-4 ${theme.textClass}`} />
                    <span>{theme.label}</span>
                    {isPrimary && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${theme.badgeClass}`}
                      >
                        Utama
                      </span>
                    )}
                  </span>
                  <span className="tabular-nums font-bold text-[#1C1917]">
                    {score.percentage}%{' '}
                    <span className="text-xs font-normal text-[#57534E]">({score.count}/8)</span>
                  </span>
                </div>
                <ProgressBar
                  value={barsReady ? score.percentage : 0}
                  max={100}
                  heightClassName="h-2.5"
                  barClassName={theme.barClass}
                  trackClassName="bg-[#F5F5F4]"
                  label={`Skor ${theme.label} ${score.percentage} persen`}
                />
              </div>
            );
          })}
        </div>
      </article>

      {/* Kekuatan & Checklist Target Mingguan */}
      <article className="rounded-3xl border border-[#E7E5E4] bg-white p-5 shadow-[0_2px_12px_rgba(28,25,23,0.04)] sm:p-6">
        <h2 className="text-base font-bold text-[#1C1917] sm:text-lg">Kekuatan Utamamu</h2>
        <ul className="mt-3 space-y-2.5">
          {primaryProfile.strengths.map((strength) => (
            <li key={strength} className="flex items-start gap-2.5 text-sm text-[#1C1917]">
              <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${primaryTheme.textClass}`} />
              <span className="leading-relaxed">{strength}</span>
            </li>
          ))}
        </ul>

        <div className="my-5 border-t border-[#E7E5E4]" />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#1C1917] sm:text-lg">
            Target Belajar Mingguan
          </h2>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${primaryTheme.badgeClass}`}>
            {checkedCount}/{primaryProfile.tips.length} dipilih
          </span>
        </div>
        <p className="mt-1 text-xs text-[#57534E]">
          Klik tips yang mau kamu coba minggu ini (tersimpan otomatis selama sesi).
        </p>

        <ol className="mt-3.5 space-y-2.5">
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
                    'flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition-all',
                    isChecked
                      ? `${primaryTheme.borderClass} ${primaryTheme.bgTintClass} text-[#1C1917]`
                      : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#1C1917] hover:border-[#D6D3D1]',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors',
                      isChecked
                        ? 'border-transparent text-white'
                        : 'border-[#D6D3D1] bg-white text-transparent',
                    ].join(' ')}
                    style={isChecked ? { backgroundColor: primaryTheme.accentHex } : undefined}
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                  <span className="leading-relaxed">{tip}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </article>

      {/* Kebiasaan yang Sebaiknya Dihindari & Rekomendasi Tools */}
      <article className="rounded-3xl border border-[#E7E5E4] bg-white p-5 shadow-[0_2px_12px_rgba(28,25,23,0.04)] sm:p-6">
        <h2 className="text-base font-bold text-[#1C1917] sm:text-lg">
          Hal yang Sebaiknya Dihindari
        </h2>
        <ul className="mt-3 space-y-2.5">
          {primaryProfile.avoidPitfalls.map((pitfall) => (
            <li key={pitfall} className="flex items-start gap-2.5 text-sm text-[#57534E]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
              <span className="leading-relaxed">{pitfall}</span>
            </li>
          ))}
        </ul>

        <div className="my-5 border-t border-[#E7E5E4]" />

        <div className="flex items-center gap-2">
          <Wrench className={`h-4 w-4 ${primaryTheme.textClass}`} />
          <h2 className="text-base font-bold text-[#1C1917] sm:text-lg">
            Rekomendasi Metode &amp; Tools
          </h2>
        </div>

        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
          {primaryProfile.recommendedTools.map((tool) => (
            <div
              key={tool.name}
              className="rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-3.5"
            >
              <p className="text-sm font-bold text-[#1C1917]">{tool.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{tool.usage}</p>
            </div>
          ))}
        </div>
      </article>

      {/* Accordion Ringkasan 8 Jawaban */}
      <article className="overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white shadow-[0_2px_12px_rgba(28,25,23,0.04)]">
        <button
          type="button"
          onClick={() => setShowAnswers((prev) => !prev)}
          aria-expanded={showAnswers}
          className="flex min-h-[56px] w-full cursor-pointer items-center justify-between px-5 py-4 text-left transition hover:bg-[#FAF9F6] sm:px-6"
        >
          <span className="text-sm font-bold text-[#1C1917] sm:text-base">
            Lihat Ringkasan 8 Jawabanmu
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#57534E] transition-transform duration-200 ${
              showAnswers ? 'rotate-180' : ''
            }`}
          />
        </button>

        {showAnswers && (
          <div className="border-t border-[#E7E5E4] px-5 pt-3 pb-5 sm:px-6">
            <ol className="space-y-3">
              {QUIZ_QUESTIONS.map((q) => {
                const chosenStyle = answers[q.id];
                const chosenOption = q.options.find((opt) => opt.style === chosenStyle);
                const optionTheme = chosenStyle ? LEARNING_STYLE_THEMES[chosenStyle] : null;

                return (
                  <li
                    key={q.id}
                    className="rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-3.5 text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#57534E]">
                        Soal {q.id} • {q.contextTag}
                      </span>
                      {optionTheme && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${optionTheme.badgeClass}`}
                        >
                          {optionTheme.label}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">{q.question}</p>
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

      {/* Kartu Promo / Soft CTA */}
      <PromoCard
        styleType={result.primaryStyle}
        offer={primaryProfile.promoOffer}
        onAction={handleOpenPromo}
      />

      {/* Aksi Pasca-Hasil & Share */}
      <div className="space-y-2.5 pt-1">
        <Button size="lg" fullWidth onClick={handleDownloadCard} disabled={isDownloading}>
          <Download className="h-4 w-4" />
          <span>{isDownloading ? 'Menyusun Kartu PNG...' : 'Unduh Kartu Hasil (PNG)'}</span>
        </Button>

        <div className={`grid gap-2.5 ${canNativeShare ? 'grid-cols-3' : 'grid-cols-2'}`}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onShareEvent('whatsapp')}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-2.5 text-sm font-semibold text-[#047857] transition hover:bg-[#D1FAE5]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <Button variant="secondary" onClick={handleCopyClick} className="px-3">
            <Copy className="h-4 w-4 shrink-0" />
            <span>Salin</span>
          </Button>

          {canNativeShare && (
            <Button variant="secondary" onClick={handleNativeShare} className="px-3">
              <Share2 className="h-4 w-4 shrink-0" />
              <span>Bagikan</span>
            </Button>
          )}
        </div>

        <Button variant="ghost" fullWidth onClick={onRetake}>
          <RotateCcw className="h-4 w-4" />
          <span>Ulangi Kuis</span>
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
