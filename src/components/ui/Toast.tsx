import { useEffect } from 'react';
import { Check, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
  durationMs?: number;
}

export function Toast({ toast, onDismiss, durationMs = 3200 }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, durationMs);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss, durationMs]);

  if (!toast) return null;

  const isSuccess = (toast.tone ?? 'success') === 'success';

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
      role="status"
      aria-live="polite"
    >
      <div className="animate-fade-slide-in pointer-events-auto flex max-w-md items-center gap-3 rounded-lg border border-white/10 bg-[#1C1917] px-4 py-3 text-sm font-medium text-[#F8F6F1] shadow-[0_8px_24px_rgba(28,25,23,0.18)]">
        {isSuccess ? (
          <Check className="h-4 w-4 shrink-0 text-[#F8F6F1]/80" strokeWidth={1.5} />
        ) : (
          <Info className="h-4 w-4 shrink-0 text-[#F8F6F1]/80" strokeWidth={1.5} />
        )}
        <span className="leading-snug">{toast.text}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Tutup notifikasi"
          className="ml-1 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded text-[#F8F6F1]/70 transition-colors hover:bg-white/10 hover:text-[#F8F6F1]"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
