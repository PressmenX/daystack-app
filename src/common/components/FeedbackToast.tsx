import { Info } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import { useToast } from '../useToast';

export function FeedbackToast() {
  const { toasts } = useToast();
  const firstToastId = toasts[0]?.id ?? null;
  const [visibleToastId, setVisibleToastId] = useState<string | null>(null);

  useEffect(() => {
    if (!firstToastId) {
      setVisibleToastId(null);
      return;
    }

    const animationFrame = window.requestAnimationFrame(() => {
      setVisibleToastId(firstToastId);
    });
    return () => window.cancelAnimationFrame(animationFrame);
  }, [firstToastId]);

  if (!firstToastId) {
    return null;
  }

  return createPortal(
    <div
      aria-live="polite"
      className={`fixed inset-x-0 bottom-0 z-9999 w-full pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-out motion-reduce:transition-none ${
        visibleToastId === firstToastId ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      {toasts.map((toast) => {
        return (
          <div
            key={toast.id}
            role="status"
            className="alert flex w-full items-center gap-3  rounded-none border border-border border-b-0 bg-surface-subtle px-4 py-3 text-content shadow-lg backdrop-blur-2xl"
          >
            <div className="flex items-center gap-2.5">
              <Info className="h-5 w-5 shrink-0 text-content-muted" />
              <span className="text-sm font-medium text-content-muted">{toast.message}</span>
            </div>
          </div>
        );
      })}
    </div>,
    document.body
  );
}
