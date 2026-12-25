import {
  ArrowRight,
  Clock,
  Eye,
  Hand,
  Headphones,
  ListChecks,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { Button } from './ui/Button';

interface IntroViewProps {
  onStart: () => void;
  answeredCount?: number;
  totalQuestions?: number;
  onResetProgress?: () => void;
}

export function IntroView({
  onStart,
  answeredCount = 0,
  totalQuestions = 8,
  onResetProgress,
}: IntroViewProps) {
  const hasProgress = answeredCount > 0;

  return (
    <section className="animate-fade-slide-in flex flex-col justify-center py-2 sm:py-6">
      <div className="rounded-3xl border border-[#E7E5E4] bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)] sm:p-8">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
          <span>Untuk Siswa SMA &amp; Mahasiswa</span>
        </div>

        <h1 className="text-[1.75rem] leading-[1.2] font-extrabold text-[#1C1917] sm:text-4xl">
          Belajar berjam-jam, tapi materi tetap susah nempel?
        </h1>

        <p className="mt-3.5 text-[15px] leading-relaxed text-[#57534E] sm:text-base">
          Bisa jadi cara belajarmu belum cocok dengan cara otakmu memproses informasi. Kenali
          kecenderungan gaya belajarmu lewat kuis singkat berbasis skenario sehari-hari.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#E7E5E4] py-3.5 text-xs font-medium text-[#57534E] sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <ListChecks className="h-4 w-4 text-[#2563EB]" />
            {totalQuestions} Soal
          </span>
          <span className="text-[#D6D3D1]" aria-hidden="true">
            •
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#2563EB]" />
            ~2 Menit
          </span>
          <span className="text-[#D6D3D1]" aria-hidden="true">
            •
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
            Gratis
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-2.5 text-center">
            <Eye className="mx-auto h-4 w-4 text-[#2563EB]" />
            <p className="mt-1 text-xs font-semibold text-[#1D4ED8]">Visual</p>
          </div>
          <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-2.5 text-center">
            <Headphones className="mx-auto h-4 w-4 text-[#D97706]" />
            <p className="mt-1 text-xs font-semibold text-[#B45309]">Auditori</p>
          </div>
          <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-2.5 text-center">
            <Hand className="mx-auto h-4 w-4 text-[#059669]" />
            <p className="mt-1 text-xs font-semibold text-[#047857]">Kinestetik</p>
          </div>
        </div>

        {hasProgress && (
          <div className="mt-5 flex items-center justify-between rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/70 px-3.5 py-2.5 text-xs font-medium text-[#1E3A8A]">
            <span>
              Progres tersimpan: <strong>{answeredCount}</strong> dari {totalQuestions} soal
              terjawab
            </span>
          </div>
        )}

        <div className="mt-6">
          <Button size="lg" fullWidth onClick={onStart}>
            <span>{hasProgress ? 'Lanjutkan Kuis' : 'Mulai Kuis Sekarang'}</span>
            <ArrowRight className="h-4 w-4" />
          </Button>

          {hasProgress && onResetProgress ? (
            <div className="mt-2.5 flex justify-center">
              <Button variant="ghost" onClick={onResetProgress}>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Mulai Ulang dari Soal 1</span>
              </Button>
            </div>
          ) : (
            <p className="mt-3 text-center text-xs text-[#57534E]">
              Tanpa login. Langsung dapat persentase V-A-K, tips belajar &amp; kartu hasil PNG.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
