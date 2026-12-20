import { useEffect, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export interface ImageZoomModalProps {
  open: boolean;
  onClose: () => void;
  image: string;
  title: string;
  subtitle?: string;
  tint?: string;
}

export function ImageZoomModal({
  open,
  onClose,
  image,
  title,
  subtitle,
  tint = '#FF9900',
}: ImageZoomModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const tileStyle = { '--tile-tint': tint } as CSSProperties;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[640px] overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close zoom preview"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)]/90 text-[var(--ink)] shadow-sm transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg-canvas)] cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div
              style={tileStyle}
              className="ambient-tile-bg flex aspect-[4/3] w-full items-center justify-center rounded-[24px] p-10"
            >
              <img
                src={image}
                alt={title}
                className="max-h-full max-w-full rounded-2xl object-contain drop-shadow-[0_24px_38px_rgba(23,23,21,0.22)]"
              />
            </div>

            <div className="mt-4 px-1">
              <h3 className="text-[19px] font-bold tracking-[-0.02em] text-[var(--ink)]">
                {title}
              </h3>
              {subtitle && (
                <p className="mt-1 text-[13.5px] text-[var(--muted-fg)]">{subtitle}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
