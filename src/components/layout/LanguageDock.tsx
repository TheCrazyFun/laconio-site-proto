import { useEffect, useRef, useState } from 'react';
import { Check, Coins, Globe } from 'lucide-react';
import { CURRENCY_OPTIONS, LOCALE_OPTIONS, useLocale } from '@/context';

const DOCK_LABELS = {
  ru: {
    langTitle: 'Язык интерфейса',
    currencyTitle: 'Валюта магазина',
    rateNote: 'Официальный курс: 1 ₴ = 2 Ł',
  },
  uk: {
    langTitle: 'Мова інтерфейсу',
    currencyTitle: 'Валюта магазину',
    rateNote: 'Офіційний курс: 1 ₴ = 2 Ł',
  },
  en: {
    langTitle: 'Interface Language',
    currencyTitle: 'Store Currency',
    rateNote: 'Official rate: 1 ₴ = 2 Ł',
  },
} as const;

export function LanguageDock() {
  const { locale, currency, localeOption, setLocale, setCurrency } = useLocale();
  const [open, setOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  const labels = DOCK_LABELS[locale] ?? DOCK_LABELS.ru;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={dockRef}
      className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-4 z-40"
    >
      {open && (
        <div className="wm-menu-enter mb-2.5 w-[272px] rounded-[24px] border border-[var(--border)] bg-[var(--popover)] p-3.5 text-[var(--ink)] shadow-[var(--shadow-popover)]">
          {/* Language Switcher */}
          <div className="flex items-center gap-1.5 px-2 pb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted-fg)]">
            <Globe className="h-3.5 w-3.5 text-[var(--brand-orange)]" />
            <span>{labels.langTitle}</span>
          </div>
          <div className="flex flex-col gap-1">
            {LOCALE_OPTIONS.map((opt) => {
              const active = opt.code === locale;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLocale(opt.code)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3 py-2 text-[14px] font-medium transition-colors ${
                    active
                      ? 'bg-[var(--muted)] font-semibold text-[var(--ink)]'
                      : 'text-[var(--muted-fg)] hover:bg-[var(--muted)]/60 hover:text-[var(--ink)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="inline-flex h-6 min-w-[30px] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] px-1.5 font-mono text-[11px] font-bold tracking-tight text-[var(--ink)]">
                      {opt.shortLabel}
                    </span>
                    <span>{opt.nativeLabel}</span>
                  </span>
                  {active && (
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--brand-emerald)] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Currency Switcher */}
          <div className="mt-3 border-t border-[var(--border)] pt-3">
            <div className="flex items-center gap-1.5 px-2 pb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted-fg)]">
              <Coins className="h-3.5 w-3.5 text-[var(--brand-emerald)]" />
              <span>{labels.currencyTitle}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {CURRENCY_OPTIONS.map((opt) => {
                const active = opt.code === currency;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setCurrency(opt.code)}
                    className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border px-3 py-2 text-[13px] font-semibold transition-all ${
                      active
                        ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg-canvas)]'
                        : 'border-[var(--border)] bg-transparent text-[var(--ink)] hover:bg-[var(--muted)]'
                    }`}
                  >
                    <span className="font-mono text-[14px]">{opt.symbol}</span>
                    <span>{opt.code === 'LAKOIN' ? 'LCN' : 'UAH'}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 px-1 text-center font-mono text-[11px] text-[var(--muted-fg)]">
              {labels.rateNote}
            </p>
          </div>
        </div>
      )}

      {/* Floating 48×48+ Frosted Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Переключить язык и валюту"
        className="wm-nav-glass wm-cta-lift inline-flex h-12 cursor-pointer items-center gap-2 rounded-2xl px-3.5 text-[var(--ink)] shadow-[var(--shadow-popover)]"
      >
        <Globe className="h-4 w-4 text-[var(--brand-orange)]" />
        <span className="font-mono text-[12px] font-bold tracking-tight">
          {localeOption.shortLabel} · {currency === 'LAKOIN' ? 'Ł' : '₴'}
        </span>
      </button>
    </div>
  );
}
