export function AnalyzingView() {
  return (
    <section
      className="animate-fade-slide-in flex min-h-[320px] items-center justify-center"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="w-full rounded-2xl border border-[#1C1917]/10 bg-white px-6 py-10 text-center shadow-[0_2px_12px_rgba(28,25,23,0.04)]">
        <p className="font-mono text-xs tabular-nums text-[#78716C]">Menganalisis 8 jawaban</p>

        <h2 className="font-display mt-3 text-[24px] leading-snug text-[#1C1917]">
          Menyusun profil belajarmu
        </h2>

        <p className="mt-2 text-sm text-[#57534E]">
          Menghitung komposisi Visual, Auditori, dan Kinestetik
        </p>

        <div className="mx-auto mt-6 h-1 max-w-xs overflow-hidden rounded-full bg-[#1C1917]/10">
          <div className="animate-analyzing-progress h-full w-full rounded-full bg-[#1D4ED8]" />
        </div>
      </div>
    </section>
  );
}
