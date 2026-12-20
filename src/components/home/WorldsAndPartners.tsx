import type { CSSProperties, SyntheticEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Compass } from 'lucide-react';
import { PillButton } from '@/components/ui';
import { useLocale } from '@/context';
import { getTranslation } from '@/data/i18n';
import { PARTNER_COMMUNITIES, REALM_CARDS, SERVER_INFO } from '@/data/server';

const FALLBACK_REALM_IMAGE = './assets/legacy/hero-bg.png';

function handleImageFallback(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied === '1') return;
  img.dataset.fallbackApplied = '1';
  img.src = FALLBACK_REALM_IMAGE;
}

export function WorldsAndPartners() {
  const { locale } = useLocale();
  const t = getTranslation(locale);

  return (
    <section
      aria-label={t.home.realmsKicker}
      className="bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1376px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-[680px]">
            <p className="eyebrow-kicker text-[var(--brand-action)] dark:text-[var(--brand-amber)]">
              {t.home.realmsKicker}
            </p>
            <h2 className="display-h2-md mt-3 text-[var(--ink)]">{t.home.realmsTitle}</h2>
            <p className="mt-3.5 text-[15px] leading-[1.6] text-[var(--muted-fg)]">
              {t.home.realmsSubtitle}
            </p>
          </div>

          <PillButton
            as="a"
            href={SERVER_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="md"
            rightIcon={<ArrowUpRight className="h-4 w-4" />}
            className="self-start md:self-auto"
          >
            {t.home.openMapCta}
          </PillButton>
        </motion.div>

        {/* 2 Large Ambient Pastel-Wash Realm Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {REALM_CARDS.map((realm, idx) => {
            const statPills = realm.stats.split('·').map((s) => s.trim()).filter(Boolean);
            const isOrangeRealm = realm.id === 'realm-laconio';

            const washStyle: CSSProperties = {
              background: isOrangeRealm
                ? 'radial-gradient(circle at 92% 14%, rgba(255, 126, 0, 0.24) 0%, rgba(255, 168, 0, 0.10) 34%, transparent 68%)'
                : 'radial-gradient(circle at 92% 14%, rgba(14, 165, 233, 0.24) 0%, rgba(56, 189, 248, 0.10) 34%, transparent 68%)',
            };

            return (
              <motion.article
                key={realm.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--shadow-soft)] transition-colors hover:border-[var(--border-strong)] sm:p-9"
              >
                {/* Pastel Ambient Corner Wash */}
                <div
                  aria-hidden="true"
                  style={washStyle}
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* Top Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-3">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]"
                        style={{
                          borderColor: `${realm.tint}40`,
                          backgroundColor: `${realm.tint}16`,
                          color: realm.tint,
                        }}
                      >
                        <Compass className="h-3.5 w-3.5" />
                        {realm.badge}
                      </span>

                      <h3 className="text-[28px] sm:text-[32px] font-semibold leading-[1.08] tracking-[-0.04em] text-[var(--ink)]">
                        {realm.name}
                      </h3>
                    </div>

                    {/* Framed Preview Emblem */}
                    <div className="h-[74px] w-[74px] shrink-0 overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg-canvas)] shadow-[0_12px_26px_-14px_rgba(23,23,21,0.3)] sm:h-[88px] sm:w-[88px]">
                      <img
                        src={realm.image}
                        alt={realm.name}
                        loading="lazy"
                        onError={handleImageFallback}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <p className="mt-3 text-[15px] font-medium text-[var(--ink)]/90">
                    {realm.tagline}
                  </p>
                  <p className="mt-2 max-w-[490px] text-[14px] leading-[1.6] text-[var(--muted-fg)]">
                    {realm.description}
                  </p>

                  {/* Stats Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {statPills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg-canvas)]/80 px-3 py-1 text-[12px] font-medium text-[var(--ink)]/85 backdrop-blur-sm dark:bg-[var(--muted)]/75"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Bar: Signature 44×44 Circular White ↗ Button Pinned Bottom-Left */}
                <div className="relative z-10 mt-8 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <a
                      href={realm.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.home.openMapCta} — ${realm.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-black/8 bg-white text-[#171715] shadow-[0_10px_22px_-10px_rgba(23,23,21,0.35)] transition-all duration-300 group-hover:scale-105 group-hover:bg-[var(--brand-orange)] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                    <a
                      href={realm.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[13px] font-semibold text-[var(--ink)] transition-colors hover:text-[var(--brand-orange)]"
                    >
                      {realm.mapUrl.replace(/^https?:\/\//, '')}
                    </a>
                  </div>

                  <a
                    href={realm.wikiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-canvas)]/80 px-3.5 py-1.5 text-[12.5px] font-semibold text-[var(--ink)] backdrop-blur-sm transition-colors hover:bg-[var(--muted)]"
                  >
                    <BookOpen className="h-3.5 w-3.5 opacity-75" />
                    <span>{t.home.openWikiCta}</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Official Community Partners Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 border-t border-[var(--border)] pt-10"
        >
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.15em] text-[var(--muted-fg)]">
              {t.home.partnersTitle}
            </h3>
            <span className="tabular-nums text-[12px] font-medium text-[var(--muted-fg)]">
              {PARTNER_COMMUNITIES.length} official
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PARTNER_COMMUNITIES.map((partner) => (
              <a
                key={partner.id}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-soft)]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--muted)]">
                    <img
                      src={partner.image}
                      alt={partner.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-semibold text-[var(--ink)]">
                      {partner.name}
                    </p>
                    <p className="truncate text-[12.5px] text-[var(--muted-fg)]">
                      {partner.role}
                    </p>
                  </div>
                </div>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--muted)] text-[var(--ink)] transition-colors group-hover:bg-[var(--brand-orange)] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
