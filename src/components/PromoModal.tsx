import { useEffect, useState } from 'react';
import { Check, Mail, X } from 'lucide-react';
import { LEARNING_STYLE_THEMES } from '../data/learningStyles';
import type { LearningStyle, StyleProfileContent } from '../types/quiz';
import { Button } from './ui/Button';

interface PromoModalProps {
  isOpen: boolean;
  styleType: LearningStyle;
  offer: StyleProfileContent['promoOffer'];
  userEmail: string;
  onClose: () => void;
  onConfirmDemoSend: (offerTitle: string) => void;
}

export function PromoModal({
  isOpen,
  styleType,
  offer,
  userEmail,
  onClose,
  onConfirmDemoSend,
}: PromoModalProps) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSent(false);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const theme = LEARNING_STYLE_THEMES[styleType];

  const handleConfirm = () => {
    setSent(true);
    onConfirmDemoSend(offer.title);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/40 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-modal-title"
    >
      <div
        className="animate-fade-slide-in w-full max-w-md rounded-2xl border border-[#1C1917]/10 bg-white p-6 shadow-[0_16px_48px_rgba(28,25,23,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-medium text-[#78716C]">Rekomendasi panduan gratis</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau panduan"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#1C1917]/10 text-[#57534E] transition-colors hover:bg-[#F3F0E9] hover:text-[#1C1917]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <h3 id="promo-modal-title" className="font-display mt-3 text-[24px] leading-snug text-[#1C1917]">
          {offer.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{offer.description}</p>

        <div className="mt-5 rounded-xl bg-[#F3F0E9] p-4">
          <p className="text-xs font-medium text-[#57534E]">Yang kamu dapatkan di panduan ini</p>
          <ul className="mt-3 space-y-2">
            {offer.previewPoints.map((point) => (
              <li key={point} className="flex items-start gap-2 text-sm text-[#1C1917]">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: theme.accentHex }}
                  strokeWidth={1.5}
                />
                <span className="leading-snug">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#1C1917]/10 bg-white px-3 py-2 text-xs text-[#57534E]">
          <Mail className="h-4 w-4 shrink-0 text-[#57534E]" strokeWidth={1.5} />
          <span className="min-w-0 flex-1 truncate">
            Pratinjau tujuan: <span className="font-medium text-[#1C1917]">{userEmail}</span>
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-2">
          {sent ? (
            <div className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#047857]/25 bg-[#F0F9F5] px-4 py-3 text-sm font-medium text-[#047857]">
              <Check className="h-4 w-4" strokeWidth={1.5} />
              <span>Simulasi pengiriman tercatat</span>
            </div>
          ) : (
            <Button size="lg" fullWidth onClick={handleConfirm}>
              <span>Kirim salinan simulasi</span>
            </Button>
          )}
          <Button variant="ghost" fullWidth onClick={onClose}>
            <span>{sent ? 'Tutup' : 'Nanti saja'}</span>
          </Button>
        </div>

        <p className="mt-2 text-center text-xs text-[#78716C]">
          Mode simulasi tugas 3A · tidak mengirim email sungguhan
        </p>
      </div>
    </div>
  );
}
