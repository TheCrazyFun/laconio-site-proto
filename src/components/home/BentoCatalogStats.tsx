import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PillButton } from '@/components/ui';
import { useLocale, useRouter } from '@/context';
import { getTranslation } from '@/data/i18n';
import { BENTO_STATS } from '@/data/server';

interface MosaicCell {
  id: string;
  image?: string;
  label?: string;
  tint?: string;
  to?: string;
}

const TOP_ROW: MosaicCell[] = [
  { id: 't1' },
  {
    id: 't2',
    image: './assets/generated/sub-full.png',
    label: 'Подписка Full',
    tint: '#F59E0B',
    to: '/product/full',
  },
  { id: 't3' },
  {
    id: 't4',
    image: './assets/generated/lakoin-coin.png',
    label: 'Лакоины Ł',
    tint: '#FFA800',
    to: '/product/lakoin-600',
  },
  {
    id: 't5',
    image: './assets/generated/kit-warrior.png',
    label: 'Набор Воин',
    tint: '#EF4444',
    to: '/product/kit-voin',
  },
  { id: 't6' },
];

const LEFT_COL: MosaicCell[] = [
  {
    id: 'l1',
    image: './assets/generated/sub-pro.png',
    label: 'Подписка Pro',
    tint: '#FF7E00',
    to: '/product/pro',
  },
  {
    id: 'l2',
    image: './assets/generated/kit-engineer.png',
    label: 'Инженер',
    tint: '#EA580C',
    to: '/product/kit-inzhener',
  },
];

const RIGHT_COL: MosaicCell[] = [
  {
    id: 'r1',
    image: './assets/generated/kit-alchemist.png',
    label: 'Алхимик',
    tint: '#EC4899',
    to: '/product/kit-alhimik',
  },
  {
    id: 'r2',
    image: './assets/generated/kit-wizard.png',
    label: 'Чародей',
    tint: '#8B5CF6',
    to: '/product/kit-charodey',
  },
];

const BOTTOM_ROW: MosaicCell[] = [
  { id: 'b1' },
  {
    id: 'b2',
    image: './assets/generated/kit-builder.png',
    label: 'Обсидиан',
    tint: '#6366F1',
    to: '/product/build-obsidian',
  },
  {
    id: 'b3',
    image: './assets/generated/kit-cavalry.png',
    label: 'Наездник+',
    tint: '#019249',
    to: '/product/kit-naezdnik-plus',
  },
  { id: 'b4' },
  {
    id: 'b5',
    image: './assets/generated/sub-lite.png',
    label: 'Подписка Lite',
    tint: '#10B981',
    to: '/product/lite',
  },
  { id: 'b6' },
];

function BentoTile({
  cell,
  onNavigate,
}: {
  cell: MosaicCell;
  onNavigate: (to: string) => void;
}) {
  if (!cell.image) {
    return (
      <div
        aria-hidden="true"
        className="aspect-square w-full rounded-[24px] lg:rounded-[28px] bg-[#F3F2EE] dark:bg-white/[0.04] border border-[var(--border)]/50"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => cell.to && onNavigate(cell.to)}
      title={cell.label}
      aria-label={cell.label}
      style={{ '--tile-tint': cell.tint ?? '#FF7E00' } as CSSProperties}
      className="group ambient-tile-bg relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[24px] lg:rounded-[28px] border border-[var(--border)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(23,23,21,0.28)] cursor-pointer"
    >
      <img
        src={cell.image}
        alt={cell.label ?? ''}
        loading="lazy"
        className="h-[68%] w-[68%] object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.18)] transition-transform duration-300 group-hover:scale-108"
      />
    </button>
  );
}

export function BentoCatalogStats() {
  const { locale } = useLocale();
  const { navigate } = useRouter();
  const t = getTranslation(locale);

  const primaryKpis = BENTO_STATS.slice(0, 2);
  const secondaryKpis = BENTO_STATS.slice(2, 4);

  const mobileStripItems = [
    TOP_ROW[1],
    TOP_ROW[3],
    TOP_ROW[4],
    RIGHT_COL[0],
    BOTTOM_ROW[1],
    BOTTOM_ROW[4],
  ];

  return (
    <section
      aria-label={t.home.bentoKicker}
      className="bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1376px] px-4 sm:px-6 lg:px-8">
        {/* Desktop 6x4 Bento Mosaic Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Mobile / Tablet Top Mini Mosaic Strip */}
          <div className="mb-8 grid grid-cols-6 gap-2.5 lg:hidden">
            {mobileStripItems.map((cell) => (
              <BentoTile key={cell.id} cell={cell} onNavigate={(to) => navigate(to)} />
            ))}
          </div>

          {/* Desktop Top Perimeter Row */}
          <div className="hidden lg:grid lg:grid-cols-6 lg:gap-4">
            {TOP_ROW.map((cell) => (
              <BentoTile key={cell.id} cell={cell} onNavigate={(to) => navigate(to)} />
            ))}
          </div>

          {/* Middle Section: Left Column + Clean White-Space Center + Right Column */}
          <div className="grid grid-cols-1 items-center gap-4 lg:my-4 lg:grid-cols-6">
            {/* Left Perimeter Column */}
            <div className="hidden lg:flex lg:flex-col lg:gap-4">
              {LEFT_COL.map((cell) => (
                <BentoTile key={cell.id} cell={cell} onNavigate={(to) => navigate(to)} />
              ))}
            </div>

            {/* Clean White-Space Editorial Center */}
            <div className="flex flex-col items-center justify-center rounded-[32px] px-4 py-8 text-center sm:px-8 lg:col-span-4 lg:py-10">
              <p className="eyebrow-kicker text-[var(--brand-action)] dark:text-[var(--brand-amber)]">
                LACONIO · {t.home.bentoKicker}
              </p>

              <h2 className="display-h2 mt-3.5 max-w-[680px] text-[var(--ink)]">
                {t.home.bentoTitle}
              </h2>

              <p className="mt-4 max-w-[540px] text-[14px] sm:text-[15px] leading-[1.55] text-[var(--muted-fg)]">
                {t.home.bentoSubtitle}
              </p>

              {/* Hairline-Divided 2-Column KPI Counters */}
              <div className="mt-8 grid w-full max-w-[640px] grid-cols-1 divide-y divide-[var(--border)] border-y border-[var(--border)] py-6 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {primaryKpis.map((stat) => (
                  <div
                    key={stat.id}
                    className="flex flex-col items-center px-4 py-3 first:pt-0 last:pb-0 sm:py-1 sm:first:pt-1 sm:last:pb-1"
                  >
                    <span className="tabular-nums text-[clamp(2.8rem,4.8vw,4.25rem)] font-bold leading-none tracking-[-0.045em] text-[var(--ink)]">
                      {stat.value}
                    </span>
                    <span className="mt-2 text-[14px] sm:text-[15px] font-semibold text-[var(--ink)]">
                      {stat.label}
                    </span>
                    <span className="mt-1 text-[12px] text-[var(--muted-fg)]">
                      {stat.sublabel}
                    </span>
                  </div>
                ))}
              </div>

              {/* Compact Secondary Fact Chips */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                {secondaryKpis.map((stat) => (
                  <span
                    key={stat.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--muted)]/70 px-3.5 py-1.5 text-[12px] text-[var(--muted-fg)]"
                  >
                    <strong className="tabular-nums font-bold text-[var(--ink)]">
                      {stat.value}
                    </strong>
                    <span>{stat.label}</span>
                  </span>
                ))}
              </div>

              {/* Primary Orange Pill CTA */}
              <div className="mt-8">
                <PillButton
                  variant="primary"
                  size="lg"
                  onClick={() => navigate('/catalog')}
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  {t.home.bentoCta}
                </PillButton>
              </div>
            </div>

            {/* Right Perimeter Column */}
            <div className="hidden lg:flex lg:flex-col lg:gap-4">
              {RIGHT_COL.map((cell) => (
                <BentoTile key={cell.id} cell={cell} onNavigate={(to) => navigate(to)} />
              ))}
            </div>
          </div>

          {/* Desktop Bottom Perimeter Row */}
          <div className="hidden lg:grid lg:grid-cols-6 lg:gap-4">
            {BOTTOM_ROW.map((cell) => (
              <BentoTile key={cell.id} cell={cell} onNavigate={(to) => navigate(to)} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
