import { BarChart3 } from 'lucide-react';

export function AnalyzingView() {
  return (
    <section
      className="animate-fade-slide-in flex min-h-[340px] items-center justify-center py-4"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="w-full rounded-3xl border border-[#E7E5E4] bg-white px-6 py-10 text-center shadow-[0_2px_12px_rgba(28,25,23,0.04)] sm:px-8">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]">
          <BarChart3 className="h-6 w-6 animate-pulse" />
        </div>

        <h2 className="text-xl font-bold text-[#1C1917]">Menyusun profil gaya belajarmu...</h2>
        <p className="mt-2 text-sm text-[#57534E]">
          Menghitung kombinasi Visual, Auditori, dan Kinestetik dari 8 jawabanmu.
        </p>

        <div className="mx-auto mt-6 h-2 max-w-xs overflow-hidden rounded-full bg-[#E7E5E4]">
          <div className="animate-analyzing-progress h-full rounded-full bg-[#2563EB]" />
        </div>
      </div>
    </section>
  );
}
