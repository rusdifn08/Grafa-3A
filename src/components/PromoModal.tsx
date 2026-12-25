import { useEffect, useState } from 'react';
import { BookMarked, CheckCircle2, Mail, X } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-modal-title"
    >
      <div
        className="animate-fade-slide-in w-full max-w-md rounded-3xl border border-[#E7E5E4] bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${theme.badgeClass}`}
          >
            <BookMarked className="h-3.5 w-3.5" />
            {offer.badge}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau panduan"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E7E5E4] text-[#57534E] transition hover:bg-[#FAF9F6] hover:text-[#1C1917]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3 id="promo-modal-title" className="mt-4 text-xl font-extrabold text-[#1C1917]">
          {offer.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{offer.description}</p>

        <div className="mt-4 rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-4">
          <p className="text-xs font-bold tracking-wide text-[#57534E] uppercase">
            Yang Kamu Dapatkan di Panduan Ini
          </p>
          <ul className="mt-2.5 space-y-2">
            {offer.previewPoints.map((point) => (
              <li key={point} className="flex items-start gap-2 text-sm text-[#1C1917]">
                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${theme.textClass}`} />
                <span className="leading-snug">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-xs text-[#57534E]">
          <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" />
          <span className="min-w-0 flex-1 truncate">
            Pratinjau tujuan: <strong className="text-[#1C1917]">{userEmail}</strong>
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-2">
          {sent ? (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-sm font-semibold text-[#047857]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Simulasi pengiriman tercatat!</span>
            </div>
          ) : (
            <Button size="lg" fullWidth onClick={handleConfirm}>
              <span>Kirim Salinan Simulasi</span>
            </Button>
          )}
          <Button variant="ghost" fullWidth onClick={onClose}>
            <span>{sent ? 'Tutup' : 'Nanti Saja'}</span>
          </Button>
        </div>

        <p className="mt-2 text-center text-[11px] text-[#78716C]">
          Mode Simulasi Tugas 3A — tidak mengirim email sungguhan ke alamat di atas.
        </p>
      </div>
    </div>
  );
}
