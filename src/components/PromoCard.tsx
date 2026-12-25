import { ArrowUpRight } from 'lucide-react';
import { LEARNING_STYLE_THEMES } from '../data/learningStyles';
import type { LearningStyle, StyleProfileContent } from '../types/quiz';
import { Button } from './ui/Button';

interface PromoCardProps {
  styleType: LearningStyle;
  offer: StyleProfileContent['promoOffer'];
  onAction: (title: string) => void;
}

export function PromoCard({ styleType, offer, onAction }: PromoCardProps) {
  const theme = LEARNING_STYLE_THEMES[styleType];

  return (
    <aside
      className={`rounded-2xl border border-[#1C1917]/10 border-l-[3px] ${theme.promoBorderClass} bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)]`}
    >
      <p className="text-xs font-medium text-[#78716C]">Rekomendasi panduan gratis</p>

      <h3 className="font-display mt-2 text-[22px] leading-snug text-[#1C1917]">{offer.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{offer.description}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Button variant="secondary" onClick={() => onAction(offer.title)}>
          <span>{offer.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </Button>
        <span className="text-xs text-[#78716C]">Contoh penawaran lanjutan (simulasi)</span>
      </div>
    </aside>
  );
}
