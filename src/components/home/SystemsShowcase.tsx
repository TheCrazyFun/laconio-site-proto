import type { CSSProperties, SyntheticEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PillButton } from '@/components/ui';
import { useLocale } from '@/context';
import { getTranslation } from '@/data/i18n';
import { GAMEPLAY_SYSTEMS, SERVER_INFO } from '@/data/server';

const FALLBACK_SYSTEM_IMAGE = './assets/legacy/hero-bg.png';

function handleImageFallback(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied === '1') return;
  img.dataset.fallbackApplied = '1';
  img.src = FALLBACK_SYSTEM_IMAGE;
}

export function SystemsShowcase() {
  const { locale } = useLocale();
  const t = getTranslation(locale);

  return (
    <section
      id="systems"
      aria-label={t.home.systemsKicker}
      className="scroll-mt-28 bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1376px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 grid grid-cols-1 items-end gap-6 lg:mb-16 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="eyebrow-kicker text-[var(--brand-action)] dark:text-[var(--brand-amber)]">
              {t.home.systemsKicker}
            </p>
            <h2 className="display-h2 mt-3.5 text-[var(--ink)]">{t.home.systemsTitle}</h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-[440px] text-[15px] leading-[1.6] text-[var(--muted-fg)]">
              {t.home.systemsSubtitle}
            </p>
            <PillButton
              as="a"
              href={SERVER_INFO.wikiUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ink"
              size="md"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              {t.home.systemsWikiCta}
            </PillButton>
          </div>
        </motion.div>

        {/* 4 Staggered Overlapping Feature Cards (desktop .stagger-card-0..3, cleanly stacked <900px) */}
        <div className="grid grid-cols-1 gap-6 pb-4 sm:grid-cols-2 min-[900px]:grid-cols-4 min-[900px]:gap-0 min-[900px]:pb-12">
          {GAMEPLAY_SYSTEMS.map((system, idx) => {
            const staggerClass = `stagger-card-${idx}` as const;

            return (
              <motion.article
                key={system.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${staggerClass} group relative flex flex-col overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-soft)] transition-[box-shadow,border-color] duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_26px_58px_-24px_rgba(23,23,21,0.3)] dark:hover:shadow-[0_26px_58px_-20px_rgba(0,0,0,0.78)]`}
              >
                {/* 4:3 Visual Banner with Ambient Tint */}
                <a
                  href={system.wikiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--tile-tint': system.tint } as CSSProperties}
                  className="ambient-tile-bg relative block aspect-[4/3] w-full overflow-hidden border-b border-[var(--border)]/60"
                >
                  <img
                    src={system.image}
                    alt={system.title}
                    loading="lazy"
                    onError={handleImageFallback}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Top-Left Number Pill */}
                  <span className="tabular-nums absolute top-3.5 left-3.5 rounded-full border border-white/30 bg-[#171715]/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                    {system.number}
                  </span>
                </a>

                {/* Card Content Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p
                      className="text-[11px] font-bold uppercase tracking-[0.13em]"
                      style={{ color: system.tint }}
                    >
                      {system.kicker}
                    </p>
                    <h3 className="mt-2 text-[19px] font-semibold leading-[1.25] tracking-[-0.025em] text-[var(--ink)]">
                      {system.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.55] text-[var(--muted-fg)]">
                      {system.description}
                    </p>
                  </div>

                  {/* Bottom Tag & Wiki Link */}
                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)]/80 pt-4">
                    <span className="truncate text-[12px] font-medium text-[var(--muted-fg)]">
                      {system.highlights[0]}
                    </span>
                    <a
                      href={system.wikiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--muted)] px-3 py-1 text-[12px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--brand-orange)] hover:text-white"
                    >
                      <span>Wiki</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
