import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PillButton } from '@/components/ui';
import { useLocale, useRouter } from '@/context';
import { getTranslation } from '@/data/i18n';
import { SCALE_COMPARISON_BARS } from '@/data/server';

export function ScaleChartSection() {
  const { locale } = useLocale();
  const { navigate } = useRouter();
  const t = getTranslation(locale);

  const maxValue = Math.max(...SCALE_COMPARISON_BARS.map((bar) => bar.value), 32);

  return (
    <section
      aria-label={t.home.scaleKicker}
      className="bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1376px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="eyebrow-kicker text-[var(--brand-action)] dark:text-[var(--brand-amber)]">
              {t.home.scaleKicker}
            </p>
            <h2 className="display-h2 mt-4 text-[var(--ink)]">{t.home.scaleTitle}</h2>
            <p className="mt-5 max-w-[460px] text-[15px] sm:text-[16px] leading-[1.6] text-[var(--muted-fg)]">
              {t.home.scaleSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PillButton
                variant="primary"
                size="lg"
                onClick={() => navigate('/catalog')}
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                {t.home.bentoCta}
              </PillButton>
            </div>
          </motion.div>

          {/* Right Monumental Pill-Bar Chart Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-[32px] border border-[var(--border)] bg-[#F9F8F4] p-6 shadow-[var(--shadow-soft)] dark:bg-[var(--card)] sm:p-9 lg:p-11">
              {/* Top Meta Strip */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--ink)] dark:bg-[var(--muted)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--brand-orange)]" />
                  1 ₴ = 2 Ł · /donate
                </span>
                <span className="tabular-nums text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-fg)]">
                  {locale === 'en'
                    ? 'Transparent Catalog Depth'
                    : locale === 'uk'
                      ? 'Прозора глибина каталогу'
                      : 'Прозрачная глубина каталога'}
                </span>
              </div>

              {/* Bar Stage with Horizontal Dashed Gridlines */}
              <div className="relative h-[280px] sm:h-[320px] w-full">
                {/* 4 Dashed Gridlines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex flex-col justify-between"
                >
                  {[40, 30, 20, 10, 0].map((tick) => (
                    <div key={tick} className="flex items-center gap-3">
                      <span className="w-6 text-right font-mono text-[11px] tabular-nums text-[var(--muted-fg)]/75">
                        {tick}
                      </span>
                      <div className="h-px flex-1 border-t border-dashed border-[var(--ink)]/12 dark:border-white/12" />
                    </div>
                  ))}
                </div>

                {/* Animated Pill-Topped Vertical Bars */}
                <div className="relative z-10 flex h-full items-end justify-around gap-6 pl-9 pr-2 pb-1 sm:gap-12 sm:px-14">
                  {SCALE_COMPARISON_BARS.map((bar, index) => {
                    const heightPct = Math.max(18, Math.round((bar.value / maxValue) * 86));
                    const isBrand = bar.variant === 'brand';

                    return (
                      <div
                        key={bar.id}
                        className="flex h-full w-full max-w-[200px] flex-col items-center justify-end"
                      >
                        <motion.div
                          initial={{ scaleY: 0, opacity: 0.4 }}
                          whileInView={{ scaleY: 1, opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.7,
                            delay: index * 0.14,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            height: `${heightPct}%`,
                            transformOrigin: 'bottom',
                          }}
                          className={`relative w-full rounded-t-[28px] rounded-b-[14px] ${
                            isBrand
                              ? 'bg-gradient-to-b from-[#FFA800] via-[#FF7E00] to-[#D95500] shadow-[0_20px_42px_-16px_rgba(255,126,0,0.55)]'
                              : 'bg-gradient-to-b from-[#019249]/25 to-[#019249]/45 dark:from-white/16 dark:to-white/10 border border-[var(--border)]'
                          }`}
                        >
                          {/* Gloss top highlight */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-4 top-2.5 h-1.5 rounded-full bg-white/30"
                          />
                          {isBrand && (
                            <span className="absolute -top-9 left-1/2 -translate-x-1/2 rounded-full bg-[var(--ink)] px-3 py-1 text-[11px] font-bold tracking-wide text-[var(--bg-canvas)] shadow-sm whitespace-nowrap">
                              ×6.4
                            </span>
                          )}
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bold Tabular Numerals & Descriptions Below Bars */}
              <div className="mt-7 grid grid-cols-2 gap-5 border-t border-[var(--border)] pt-6 sm:gap-10">
                {SCALE_COMPARISON_BARS.map((bar) => {
                  const isBrand = bar.variant === 'brand';
                  return (
                    <div key={bar.id} className="text-center sm:text-left">
                      <div className="flex flex-wrap items-baseline justify-center gap-2 sm:justify-start">
                        <span
                          className={`tabular-nums text-[clamp(2.35rem,4.2vw,3.75rem)] font-bold leading-none tracking-[-0.04em] ${
                            isBrand
                              ? 'text-[var(--brand-orange)]'
                              : 'text-[var(--ink)]/55'
                          }`}
                        >
                          {bar.value}
                        </span>
                        <span className="text-[14px] font-semibold text-[var(--ink)]">
                          {bar.label}
                        </span>
                      </div>
                      <p className="mt-2 text-[13px] leading-[1.45] text-[var(--muted-fg)]">
                        {bar.caption}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
