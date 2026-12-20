import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { LaconioLogo } from '@/components/ui';
import { useLocale } from '@/context';
import { getTranslation } from '@/data/i18n';
import { COMPARISON_ROWS } from '@/data/server';

export function ComparisonMatrix() {
  const { locale } = useLocale();
  const t = getTranslation(locale);

  return (
    <section
      aria-label={t.home.compareKicker}
      className="bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1376px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[780px] text-center"
        >
          <p className="eyebrow-kicker text-[var(--brand-action)] dark:text-[var(--brand-amber)]">
            {t.home.compareKicker}
          </p>
          <h2 className="display-h2 mt-3.5 text-[var(--ink)]">{t.home.compareTitle}</h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[var(--muted-fg)]">
            {t.home.compareSubtitle}
          </p>
        </motion.div>

        {/* Elevated Comparison Table Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-12 max-w-[1040px] overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-soft)]"
        >
          {/* Desktop Column Header */}
          <div className="hidden grid-cols-[1.05fr_1.25fr_1fr] items-center border-b border-[var(--border)] bg-[var(--muted)]/55 px-7 py-5 md:grid">
            <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--muted-fg)]">
              {t.home.compareColFeature}
            </div>
            <div className="flex items-center gap-2 pl-4">
              <LaconioLogo size={22} showWordmark wordmarkClassName="text-[16px] text-[var(--ink)]" />
            </div>
            <div className="pl-4 text-[13px] font-semibold text-[var(--muted-fg)]">
              {t.home.compareColOthers}
            </div>
          </div>

          {/* 8 Airy Hairline-Separated Comparison Rows */}
          <div className="divide-y divide-[var(--border)]">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.id}
                className={`grid grid-cols-1 gap-4 px-5 py-5 transition-colors hover:bg-[var(--muted)]/35 sm:px-7 md:grid-cols-[1.05fr_1.25fr_1fr] md:items-center md:gap-0 md:py-5 ${
                  row.highlight ? 'bg-[var(--brand-orange)]/[0.03] dark:bg-[var(--brand-orange)]/[0.05]' : ''
                }`}
              >
                {/* Feature Name */}
                <div className="flex items-center gap-2.5 pr-4">
                  {row.highlight && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-[var(--brand-orange)]"
                    />
                  )}
                  <span className="text-[15px] font-semibold leading-[1.35] text-[var(--ink)]">
                    {row.feature}
                  </span>
                </div>

                {/* Laconio Cell (Emerald Checkmark Circle) */}
                <div className="flex items-start gap-3 md:border-l md:border-[var(--border)]/70 md:pl-5 md:pr-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#019249]/14 text-[#019249] dark:bg-emerald-400/18 dark:text-emerald-300"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                  </span>
                  <div className="min-w-0">
                    <span className="mb-0.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-[#019249] dark:text-emerald-400 md:hidden">
                      {t.home.compareColLaconio}
                    </span>
                    <p className="text-[13.5px] leading-[1.5] text-[var(--ink)]/90">
                      {row.laconio}
                    </p>
                  </div>
                </div>

                {/* Others Cell (Crimson X Circle) */}
                <div className="flex items-start gap-3 md:border-l md:border-[var(--border)]/70 md:pl-5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DC2626]/10 text-[#DC2626] dark:bg-red-400/14 dark:text-red-400"
                  >
                    <X className="h-3.5 w-3.5 stroke-[2.75]" />
                  </span>
                  <div className="min-w-0">
                    <span className="mb-0.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--muted-fg)] md:hidden">
                      {t.home.compareColOthers}
                    </span>
                    <p className="text-[13.5px] leading-[1.5] text-[var(--muted-fg)]">
                      {row.others}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
