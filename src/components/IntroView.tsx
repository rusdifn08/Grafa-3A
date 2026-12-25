import { ArrowRight, RotateCcw } from 'lucide-react';
import { Button } from './ui/Button';
import { InkUnderline } from './ui/InkUnderline';

interface IntroViewProps {
  onStart: () => void;
  answeredCount?: number;
  totalQuestions?: number;
  onResetProgress?: () => void;
}

const SPECIMEN_BARS = [
  { label: 'Visual', percent: 63, active: true },
  { label: 'Auditori', percent: 25, active: false },
  { label: 'Kinestetik', percent: 12, active: false },
] as const;

export function IntroView({
  onStart,
  answeredCount = 0,
  totalQuestions = 8,
  onResetProgress,
}: IntroViewProps) {
  const hasProgress = answeredCount > 0;

  return (
    <section className="animate-fade-slide-in flex flex-col gap-8">
      {/* Calm editorial lead on paper */}
      <div>
        <p className="text-xs font-medium text-[#78716C]">Siswa SMA &amp; mahasiswa</p>

        <h1 className="font-display mt-3 text-[32px] leading-[1.16] text-[#1C1917] sm:text-[40px]">
          Kenali cara belajarmu agar materi lebih cepat{' '}
          <span className="relative inline-block whitespace-nowrap">
            <span>nempel</span>
            <InkUnderline className="absolute -bottom-0.5 left-0" color="#1D4ED8" />
          </span>
        </h1>

        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#57534E]">
          Delapan pertanyaan skenario sehari-hari untuk memetakan kecenderungan Visual, Auditori,
          atau Kinestetik lengkap dengan langkah belajar praktis.
        </p>

        <p className="mt-4 font-mono text-xs tabular-nums text-[#78716C]">
          {totalQuestions} soal · ~2 menit · Tanpa login
        </p>

        {hasProgress && (
          <div className="mt-4 rounded-xl border border-[#1D4ED8]/20 bg-[#F2F6FC] px-4 py-3 text-xs font-medium text-[#1E40AF]">
            Progres tersimpan ·{' '}
            <span className="font-mono tabular-nums">
              {answeredCount}/{totalQuestions}
            </span>{' '}
            soal terjawab
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button size="lg" onClick={onStart} className="w-full sm:w-auto">
            <span>{hasProgress ? 'Lanjutkan kuis' : 'Mulai kuis'}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Button>

          {hasProgress && onResetProgress && (
            <Button variant="ghost" onClick={onResetProgress}>
              <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
              <span>Mulai dari awal</span>
            </Button>
          )}
        </div>
      </div>

      {/* One Bright Element: real specimen index card showing the output */}
      <figure
        aria-label="Contoh kartu hasil BelajarPas"
        className="rounded-2xl border border-[#1C1917]/10 bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)]"
      >
        <div className="flex items-center justify-between border-b border-[#1C1917]/8 pb-3">
          <figcaption className="font-mono text-xs text-[#78716C]">Contoh kartu hasil</figcaption>
          <span className="font-mono text-xs tabular-nums text-[#78716C]">V-A-K · 100%</span>
        </div>

        <div className="mt-4">
          <p className="font-display text-[24px] leading-tight text-[#1C1917]">Pembelajar Visual</p>
          <p className="mt-1 text-xs text-[#57534E]">
            Cepat menangkap pola, alur, dan gambaran besar lewat mata
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {SPECIMEN_BARS.map((bar) => (
            <div key={bar.label} className="grid grid-cols-[76px_1fr_40px] items-center gap-3">
              <span
                className={`text-xs ${
                  bar.active ? 'font-medium text-[#1C1917]' : 'text-[#57534E]'
                }`}
              >
                {bar.label}
              </span>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3F0E9]">
                <div
                  className={`h-full origin-left rounded-full ${
                    bar.active ? 'bg-[#1D4ED8]' : 'bg-[#A8A29E]'
                  }`}
                  style={{ width: `${bar.percent}%` }}
                />
              </div>
              <span
                className={`text-right font-mono text-xs tabular-nums ${
                  bar.active ? 'font-medium text-[#1D4ED8]' : 'text-[#78716C]'
                }`}
              >
                {bar.percent}%
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl bg-[#F3F0E9] px-4 py-3 text-xs leading-relaxed text-[#57534E]">
          Catatan belajar: ubah satu bab teks panjang menjadi mind map satu halaman sebelum dihafal.
        </div>
      </figure>
    </section>
  );
}
