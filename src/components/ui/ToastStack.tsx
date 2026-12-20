import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import type { ToastTone } from '@/types';

const TONE_ICON: Record<ToastTone, typeof CheckCircle2> = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  error: XCircle,
};

const TONE_COLOR: Record<ToastTone, string> = {
  success: 'text-[var(--brand-emerald)]',
  info: 'text-[var(--status-info)]',
  warning: 'text-[var(--status-amber)]',
  error: 'text-[var(--status-crimson)]',
};

export function ToastStack() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed right-4 bottom-4 z-[60] flex w-[calc(100vw-2rem)] max-w-[360px] flex-col gap-2.5 sm:right-5 sm:bottom-5"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = TONE_ICON[toast.tone];
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="wm-nav-glass pointer-events-auto flex items-start gap-3 rounded-[20px] px-4 py-3 text-[var(--ink)]"
            >
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${TONE_COLOR[toast.tone]}`} />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold leading-snug">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 truncate font-mono text-[12px] text-[var(--muted-fg)]">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Закрыть уведомление"
                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--muted-fg)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
