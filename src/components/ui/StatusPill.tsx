import type { ReactNode } from 'react';

export type StatusPillTone =
  | 'emerald'
  | 'orange'
  | 'info'
  | 'amber'
  | 'crimson'
  | 'violet'
  | 'neutral';

export interface StatusPillProps {
  tone?: StatusPillTone;
  size?: 'xs' | 'sm';
  dot?: boolean;
  pulse?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

const TONE_CLASSES: Record<StatusPillTone, string> = {
  emerald:
    'bg-emerald-500/12 text-[#006E37] dark:bg-emerald-400/15 dark:text-emerald-300 border-emerald-500/20',
  orange:
    'bg-orange-500/12 text-[#BC4700] dark:bg-orange-400/16 dark:text-orange-300 border-orange-500/22',
  info:
    'bg-sky-500/12 text-[#1D67A3] dark:bg-sky-400/15 dark:text-sky-300 border-sky-500/20',
  amber:
    'bg-amber-500/14 text-[#8A5700] dark:bg-amber-400/16 dark:text-amber-200 border-amber-500/22',
  crimson:
    'bg-red-500/12 text-[#C4122C] dark:bg-red-400/16 dark:text-red-300 border-red-500/20',
  violet:
    'bg-violet-500/12 text-[#6D28D9] dark:bg-violet-400/16 dark:text-violet-300 border-violet-500/20',
  neutral:
    'bg-white/80 text-[var(--ink)] dark:bg-neutral-900/80 dark:text-neutral-200 border-[var(--border)]',
};

const DOT_CLASSES: Record<StatusPillTone, string> = {
  emerald: 'bg-[#019249] dark:bg-emerald-400',
  orange: 'bg-[#FF7E00] dark:bg-orange-400',
  info: 'bg-[#2C82C9] dark:bg-sky-400',
  amber: 'bg-[#D48A10] dark:bg-amber-300',
  crimson: 'bg-[#DC2626] dark:bg-red-400',
  violet: 'bg-[#7C3AED] dark:bg-violet-400',
  neutral: 'bg-neutral-400',
};

export function StatusPill({
  tone = 'neutral',
  size = 'xs',
  dot = false,
  pulse = false,
  icon,
  className = '',
  children,
}: StatusPillProps) {
  const sizeClass =
    size === 'sm'
      ? 'px-2.5 py-1 text-[12px] gap-1.5'
      : 'px-2 py-0.5 text-[11px] gap-1';

  return (
    <span
      className={`inline-flex items-center rounded-full border font-semibold leading-tight backdrop-blur-md whitespace-nowrap ${sizeClass} ${TONE_CLASSES[tone]} ${className}`}
    >
      {dot && (
        <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
          {pulse && (
            <span
              aria-hidden="true"
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${DOT_CLASSES[tone]}`}
            />
          )}
          <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${DOT_CLASSES[tone]}`} />
        </span>
      )}
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
