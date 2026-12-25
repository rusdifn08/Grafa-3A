import { ArrowUpRight, BookMarked } from 'lucide-react';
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
      className={`rounded-2xl border ${theme.promoBorderClass} ${theme.bgTintClass} p-5 sm:p-6`}
    >
      <div className="mb-2.5 flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${theme.badgeClass}`}
        >
          <BookMarked className="h-3.5 w-3.5" />
          {offer.badge}
        </span>
      </div>

      <h3 className="text-base font-bold text-[#1C1917] sm:text-lg">{offer.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">{offer.description}</p>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Button
          variant="secondary"
          onClick={() => onAction(offer.title)}
          className="border-[#1C1917]/15 bg-white text-[#1C1917] hover:bg-[#FAF9F6]"
        >
          <span>{offer.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </Button>
        <span className="text-xs text-[#57534E]">Contoh penawaran lanjutan (simulasi)</span>
      </div>
    </aside>
  );
}
