import { useEffect } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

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
      className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-4 pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <div className="pointer-events-auto flex max-w-md items-center gap-2.5 rounded-xl border border-[#1C1917]/10 bg-[#1C1917] px-4 py-3 text-sm font-medium text-white shadow-lg animate-fade-slide-in">
        {isSuccess ? (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" />
        ) : (
          <Info className="h-4 w-4 shrink-0 text-[#60A5FA]" />
        )}
        <span className="leading-snug">{toast.text}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Tutup notifikasi"
          className="ml-1 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
