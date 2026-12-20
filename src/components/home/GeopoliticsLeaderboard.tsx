import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Crown,
  Factory,
  Flame,
  Globe2,
  Pickaxe,
  Radio,
} from 'lucide-react';
import { PillButton, StatusPill } from '@/components/ui';
import { useLocale } from '@/context';
import { getTranslation } from '@/data/i18n';
import { SERVER_INFO, UNION_LEADERBOARD, type UnionLeaderboardEntry } from '@/data/server';

const GEOPOLITICAL_FEATURES: Record<'ru' | 'uk' | 'en', string[]> = {
  ru: [
    'Towny-города',
    'Биржа /trade',
    'Осады /raid',
    'Поводы /wargoals',
    'Флот Missaria',
    'Web3 Bridge',
  ],
  uk: [
    'Towny-міста',
    'Біржа /trade',
    'Облоги /raid',
    'Приводи /wargoals',
    'Флот Missaria',
    'Web3 Bridge',
  ],
  en: [
    'Towny Nations',
    '/trade Exchange',
    '/raid Sieges',
    '/wargoals Casus Belli',
    'Missaria Fleet',
    'Web3 Bridge',
  ],
};

function SpecIcon({ spec }: { spec: UnionLeaderboardEntry['specialization'] }) {
  if (spec === 'Завод') return <Factory className="h-3.5 w-3.5" />;
  if (spec === 'Нефтевышка') return <Flame className="h-3.5 w-3.5" />;
  return <Pickaxe className="h-3.5 w-3.5" />;
}

function getTierStyles(tier: UnionLeaderboardEntry['tier']) {
  switch (tier) {
    case 'gold':
      return {
        badge:
          'bg-[#FFCA3A]/22 text-[#8C5E00] border-[#FFCA3A]/60 dark:bg-[#FFCA3A]/18 dark:text-[#FFD966]',
        bar: 'from-[#FFA800] to-[#FF7E00]',
      };
    case 'silver':
      return {
        badge:
          'bg-slate-400/20 text-slate-700 border-slate-400/50 dark:bg-slate-300/15 dark:text-slate-200',
        bar: 'from-slate-400 to-slate-500 dark:from-slate-300 dark:to-slate-500',
      };
    case 'bronze':
      return {
        badge:
          'bg-[#E0863C]/20 text-[#9A4B0E] border-[#E0863C]/50 dark:bg-[#E0863C]/18 dark:text-[#F4A663]',
        bar: 'from-[#E0863C] to-[#C2651D]',
      };
    default:
      return {
        badge: 'bg-[var(--muted)] text-[var(--muted-fg)] border-[var(--border)]',
        bar: 'from-[#019249]/70 to-[#019249]',
      };
  }
}

export function GeopoliticsLeaderboard() {
  const { locale } = useLocale();
  const t = getTranslation(locale);
  const features = GEOPOLITICAL_FEATURES[locale] ?? GEOPOLITICAL_FEATURES.ru;

  return (
    <section
      id="leaderboard"
      aria-label={t.home.leaderboardKicker}
      className="scroll-mt-28 bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1376px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Geopolitical Identity + 3-Col Feature List + Notice Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="eyebrow-kicker text-[var(--brand-action)] dark:text-[var(--brand-amber)]">
              {t.home.leaderboardKicker}
            </p>
            <h2 className="display-h2 mt-3.5 text-[var(--ink)]">{t.home.leaderboardTitle}</h2>
            <p className="mt-5 max-w-[540px] text-[15px] sm:text-[16px] leading-[1.6] text-[var(--muted-fg)]">
              {t.home.leaderboardSubtitle}
            </p>

            {/* 3-Column Orange-Bulleted Feature List */}
            <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-3.5 sm:grid-cols-3">
              {features.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[14px] font-medium text-[var(--ink)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--brand-orange)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Fine-Bordered Pill Notice */}
            <div className="mt-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-orange)]/45 bg-[var(--brand-orange)]/[0.06] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brand-action)] dark:text-[var(--brand-amber)]">
                <Radio className="h-3.5 w-3.5" />
                JAVA {SERVER_INFO.version} · {SERVER_INFO.maxPlayers} SLOTS · TOWNY
              </span>
            </div>

            {/* External Live Map Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PillButton
                as="a"
                href={SERVER_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ink"
                size="md"
                leftIcon={<Globe2 className="h-4 w-4" />}
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                map.laconio.me
              </PillButton>
              <PillButton
                as="a"
                href={SERVER_INFO.missariaMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="md"
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                missaria.laconio.me
              </PillButton>
            </div>
          </motion.div>

          {/* Right Column: Stylized Geopolitical Radar Globe + Top-5 Union Podium */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[30px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow-soft)] sm:p-8">
              {/* Ambient Radial Orange Corner Glow + Stylized Geopolitical Globe SVG */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,126,0,0.22)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(255,126,0,0.18)_0%,transparent_70%)]"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 220 220"
                className="pointer-events-none absolute -top-10 -right-10 h-52 w-52 text-[var(--brand-orange)]/18 dark:text-[var(--brand-orange)]/15"
              >
                <circle cx="110" cy="110" r="92" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 6" />
                <circle cx="110" cy="110" r="64" fill="none" stroke="currentColor" strokeWidth="1" />
                <ellipse cx="110" cy="110" rx="92" ry="36" fill="none" stroke="currentColor" strokeWidth="1" />
                <ellipse cx="110" cy="110" rx="36" ry="92" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="152" cy="72" r="4" fill="#FF7E00" />
                <circle cx="80" cy="126" r="3.5" fill="#019249" />
                <circle cx="136" cy="144" r="3" fill="#FFA800" />
              </svg>

              {/* Card Header */}
              <div className="relative z-10 mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-orange)]/14 text-[var(--brand-orange)]">
                    <Crown className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                      {t.home.leaderboardKicker} · Top 5
                    </h3>
                    <p className="text-[12px] text-[var(--muted-fg)]">
                      {SERVER_INFO.name} Season Economy
                    </p>
                  </div>
                </div>

                <StatusPill tone="emerald" size="sm" dot pulse>
                  Live
                </StatusPill>
              </div>

              {/* Top-5 Union Podium Rows */}
              <div className="relative z-10 space-y-3">
                {UNION_LEADERBOARD.map((entry, idx) => {
                  const tierStyles = getTierStyles(entry.tier);
                  const xpPct =
                    entry.xpNext > 0
                      ? Math.max(8, Math.min(100, Math.round((entry.xp / entry.xpNext) * 100)))
                      : 8;

                  return (
                    <motion.div
                      key={entry.town}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--bg-canvas)]/80 p-3.5 transition-colors hover:border-[var(--brand-orange)]/40 dark:bg-[var(--muted)]/45"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-[13px] font-bold ${tierStyles.badge}`}
                          >
                            #{entry.rank}
                          </span>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="truncate text-[14.5px] font-semibold text-[var(--ink)]">
                                {entry.town}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-fg)]">
                                <SpecIcon spec={entry.specialization} />
                                {entry.specialization}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 text-[12px]">
                          <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-0.5 font-semibold text-[var(--ink)]">
                            Lv.{entry.level} · {entry.levelName}
                          </span>
                          <span className="tabular-nums font-mono text-[11.5px] text-[var(--muted-fg)]">
                            {entry.xp}/{entry.xpNext} XP
                          </span>
                        </div>
                      </div>

                      {/* Crisp XP Progress Bar */}
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--muted)]">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${tierStyles.bar}`}
                          style={{ width: `${xpPct}%` }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Footer Sync Note */}
              <p className="relative z-10 mt-5 text-[12px] leading-[1.45] text-[var(--muted-fg)]">
                {t.home.leaderboardLiveNote}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
