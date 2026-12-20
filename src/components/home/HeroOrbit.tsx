import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Compass, ShoppingBag } from 'lucide-react';
import { PillButton } from '@/components/ui';
import { useLocale, useRouter } from '@/context';
import { useCopyToClipboard, useServerStatus } from '@/hooks';
import { getTranslation } from '@/data/i18n';
import { SERVER_INFO } from '@/data/server';

interface OrbitTile {
  id: string;
  label: string;
  image: string;
  tint: string;
  to: string;
  ring: 'outer' | 'inner';
  angleDeg: number;
}

const ORBIT_TILES: OrbitTile[] = [
  // Outer ring (8 items evenly spaced at 45° intervals)
  {
    id: 'sub-full',
    label: 'Full',
    image: './assets/generated/sub-full.png',
    tint: '#F59E0B',
    to: '/product/full',
    ring: 'outer',
    angleDeg: 18,
  },
  {
    id: 'kit-warrior',
    label: 'Воин',
    image: './assets/generated/kit-warrior.png',
    tint: '#EF4444',
    to: '/product/kit-voin',
    ring: 'outer',
    angleDeg: 63,
  },
  {
    id: 'system-missaria',
    label: 'Missaria',
    image: './assets/generated/system-missaria.png',
    tint: '#0EA5E9',
    to: '/#systems',
    ring: 'outer',
    angleDeg: 108,
  },
  {
    id: 'kit-engineer',
    label: 'Инженер',
    image: './assets/generated/kit-engineer.png',
    tint: '#EA580C',
    to: '/product/kit-inzhener',
    ring: 'outer',
    angleDeg: 153,
  },
  {
    id: 'sub-pro',
    label: 'Pro',
    image: './assets/generated/sub-pro.png',
    tint: '#FF7E00',
    to: '/product/pro',
    ring: 'outer',
    angleDeg: 198,
  },
  {
    id: 'kit-wizard',
    label: 'Чародей',
    image: './assets/generated/kit-wizard.png',
    tint: '#8B5CF6',
    to: '/product/kit-charodey',
    ring: 'outer',
    angleDeg: 243,
  },
  {
    id: 'system-artillery',
    label: 'Artillery',
    image: './assets/generated/system-artillery.png',
    tint: '#D95500',
    to: '/#systems',
    ring: 'outer',
    angleDeg: 288,
  },
  {
    id: 'kit-builder',
    label: 'Обсидиан',
    image: './assets/generated/kit-builder.png',
    tint: '#6366F1',
    to: '/product/build-obsidian',
    ring: 'outer',
    angleDeg: 333,
  },

  // Inner ring (4 items evenly spaced at 90° intervals, counter-rotating)
  {
    id: 'lakoin-coin',
    label: 'Лакоины Ł',
    image: './assets/generated/lakoin-coin.png',
    tint: '#FFA800',
    to: '/product/lakoin-600',
    ring: 'inner',
    angleDeg: 35,
  },
  {
    id: 'sub-lite',
    label: 'Lite',
    image: './assets/generated/sub-lite.png',
    tint: '#10B981',
    to: '/product/lite',
    ring: 'inner',
    angleDeg: 125,
  },
  {
    id: 'kit-alchemist',
    label: 'Алхимик',
    image: './assets/generated/kit-alchemist.png',
    tint: '#EC4899',
    to: '/product/kit-alhimik',
    ring: 'inner',
    angleDeg: 215,
  },
  {
    id: 'kit-cavalry',
    label: 'Наездник+',
    image: './assets/generated/kit-cavalry.png',
    tint: '#019249',
    to: '/product/kit-naezdnik-plus',
    ring: 'inner',
    angleDeg: 305,
  },
];

function OrbitItemButton({
  tile,
  radiusCss,
  sizeClass,
  durationSec,
  onSelect,
}: {
  tile: OrbitTile;
  radiusCss: string;
  sizeClass: string;
  durationSec: number;
  onSelect: (to: string) => void;
}) {
  const rad = (tile.angleDeg * Math.PI) / 180;
  const xFactor = Math.cos(rad);
  const yFactor = Math.sin(rad);

  const posStyle: CSSProperties = {
    left: `calc(50% + ${xFactor.toFixed(4)} * ${radiusCss})`,
    top: `calc(50% + ${yFactor.toFixed(4)} * ${radiusCss})`,
    transform: 'translate(-50%, -50%)',
  };

  const uprightStyle = {
    '--orbit-duration': `${durationSec}s`,
  } as CSSProperties;

  const tileStyle = {
    '--tile-tint': tile.tint,
  } as CSSProperties;

  return (
    <div className="absolute pointer-events-auto" style={posStyle}>
      <div className="orbit-item-upright" style={uprightStyle}>
        <button
          type="button"
          onClick={() => onSelect(tile.to)}
          title={tile.label}
          aria-label={tile.label}
          style={tileStyle}
          className={`group ambient-tile-bg relative flex items-center justify-center rounded-[22px] sm:rounded-[26px] border border-[var(--border)] shadow-[0_14px_34px_-18px_rgba(23,23,21,0.32)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.7)] transition-transform duration-300 hover:scale-110 focus-visible:scale-110 cursor-pointer ${sizeClass}`}
        >
          <img
            src={tile.image}
            alt={tile.label}
            loading="eager"
            className="h-[72%] w-[72%] object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.18)] transition-transform duration-300 group-hover:scale-105"
          />
          <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-[var(--ink)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--bg-canvas)] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 whitespace-nowrap">
            {tile.label}
          </span>
        </button>
      </div>
    </div>
  );
}

export function HeroOrbit() {
  const { locale } = useLocale();
  const { navigate } = useRouter();
  const status = useServerStatus();
  const { copied, copy } = useCopyToClipboard();
  const t = getTranslation(locale);

  const slotsWord =
    locale === 'uk' ? 'слотів' : locale === 'en' ? 'slots' : 'слотов';

  const outerTiles = ORBIT_TILES.filter((item) => item.ring === 'outer');
  const innerTiles = ORBIT_TILES.filter((item) => item.ring === 'inner');

  const handleCopyIp = () => {
    void copy(SERVER_INFO.ip, {
      toastTitle: t.nav.copyIpToast,
      toastDescription: `${SERVER_INFO.platform} ${SERVER_INFO.version}`,
    });
  };

  const handleScrollToStart = () => {
    const target = document.getElementById('how-to-start');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/#how-to-start');
    }
  };

  return (
    <section
      aria-label="Laconio Hero"
      className="relative flex min-h-[640px] min-h-[calc(100svh-88px)] w-full items-center justify-center overflow-hidden bg-[var(--bg-canvas)] px-4 py-14 sm:px-6 lg:px-8"
    >
      {/* Orbital Field Background */}
      <div
        className="orbit-stage-mask pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="false"
      >
        <div
          className="relative h-[860px] w-[860px] sm:h-[980px] sm:w-[980px] lg:h-[1120px] lg:w-[1120px] shrink-0"
          style={
            {
              '--orbit-r-outer': 'clamp(225px, 34vw, 455px)',
              '--orbit-r-inner': 'clamp(145px, 22vw, 305px)',
            } as CSSProperties
          }
        >
          {/* Subtle architectural orbital tracks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--ink)]/[0.08] dark:border-white/[0.08]"
            style={{
              width: 'calc(var(--orbit-r-outer) * 2)',
              height: 'calc(var(--orbit-r-outer) * 2)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--ink)]/[0.07] dark:border-white/[0.07]"
            style={{
              width: 'calc(var(--orbit-r-inner) * 2)',
              height: 'calc(var(--orbit-r-inner) * 2)',
            }}
          />

          {/* Outer Orbit Ring (8 tiles, clockwise) */}
          <div
            className="orbit-ring pointer-events-none absolute inset-0"
            style={{ '--orbit-duration': '96s' } as CSSProperties}
          >
            {outerTiles.map((tile) => (
              <OrbitItemButton
                key={tile.id}
                tile={tile}
                radiusCss="var(--orbit-r-outer)"
                sizeClass="h-[68px] w-[68px] sm:h-[88px] sm:w-[88px] lg:h-[104px] lg:w-[104px]"
                durationSec={96}
                onSelect={(to) => navigate(to)}
              />
            ))}
          </div>

          {/* Inner Orbit Ring (4 tiles, counter-clockwise) */}
          <div
            className="orbit-ring orbit-ring--reverse pointer-events-none absolute inset-0"
            style={{ '--orbit-duration': '72s' } as CSSProperties}
          >
            {innerTiles.map((tile) => (
              <OrbitItemButton
                key={tile.id}
                tile={tile}
                radiusCss="var(--orbit-r-inner)"
                sizeClass="h-[60px] w-[60px] sm:h-[76px] sm:w-[76px] lg:h-[90px] lg:w-[90px]"
                durationSec={72}
                onSelect={(to) => navigate(to)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Radial Cream / Obsidian Center Scrim for 100% Display Type Legibility */}
      <div
        aria-hidden="true"
        className="orbit-center-scrim pointer-events-none absolute inset-0 z-[2]"
      />

      {/* Centerpiece */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex max-w-[920px] flex-col items-center text-center"
      >
        {/* Interactive Live Server Status + One-Click Copy IP Pill */}
        <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/90 px-2.5 py-1.5 shadow-[0_12px_30px_-18px_rgba(23,23,21,0.28)] backdrop-blur-md dark:bg-[var(--card)]/88">
          <span className="inline-flex items-center gap-2 pl-2 pr-1 text-[12px] sm:text-[13px] font-semibold text-[var(--ink)]">
            <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                  status.isOffline ? 'bg-[#D48A10]' : 'bg-[#019249]'
                }`}
              />
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  status.isOffline ? 'bg-[#D48A10]' : 'bg-[#019249]'
                }`}
              />
            </span>
            {status.isLive ? (
              <span className="tabular-nums">
                <strong className="font-bold text-[#019249] dark:text-emerald-400">
                  {status.online}
                </strong>
                <span className="text-[var(--muted-fg)]">/{status.max}</span>{' '}
                <span className="text-[var(--muted-fg)] font-medium">{t.hero.onlineLabel}</span>
              </span>
            ) : (
              <span className="tabular-nums text-[var(--ink)]/85">
                {t.hero.versionBadge} · {status.max} {slotsWord}
              </span>
            )}
          </span>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-[var(--border)] sm:inline-block"
          />

          <button
            type="button"
            onClick={handleCopyIp}
            className={`wm-cta-lift inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] sm:text-[13px] font-semibold transition-colors cursor-pointer ${
              copied
                ? 'bg-[#019249] text-white'
                : 'bg-[var(--muted)] text-[var(--ink)] hover:bg-[var(--brand-orange)]/14 hover:text-[var(--brand-action)] dark:hover:text-[var(--brand-amber)]'
            }`}
          >
            <span className="font-mono tracking-tight">{SERVER_INFO.ip}</span>
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline font-sans text-[11px]">
                  {t.hero.copiedLabel}
                </span>
              </>
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0 opacity-70" />
            )}
          </button>
        </div>

        {/* 2-Line Editorial Display H1 */}
        <h1 className="display-hero text-[var(--ink)]">
          <span className="block">{t.hero.titleLine1}</span>
          <span className="block text-[var(--brand-orange)]">{t.hero.titleLine2}</span>
        </h1>

        {/* Balanced Lead Paragraph */}
        <p className="mt-5 max-w-[600px] text-[clamp(1rem,1.35vw,1.16rem)] leading-[1.55] text-[var(--ink)]/78 [text-wrap:balance]">
          {t.hero.subtitle}
        </p>

        {/* Dual Solid Pill CTAs */}
        <div className="mt-8 flex w-full max-w-[420px] flex-col items-center justify-center gap-2.5 sm:w-auto sm:max-w-none sm:flex-row">
          <PillButton
            variant="primary"
            size="lg"
            onClick={() => navigate('/catalog')}
            leftIcon={<ShoppingBag className="h-4 w-4" />}
            rightIcon={<ArrowRight className="h-4 w-4" />}
            className="w-full min-w-[200px] sm:w-auto"
          >
            {t.hero.primaryCta}
          </PillButton>

          <PillButton
            variant="emerald"
            size="lg"
            onClick={handleScrollToStart}
            leftIcon={<Compass className="h-4 w-4" />}
            className="w-full min-w-[200px] sm:w-auto"
          >
            {t.hero.secondaryCta}
          </PillButton>
        </div>

        {/* Subtle Hero Meta Note */}
        <p className="mt-5 text-[12px] font-medium tracking-[0.04em] text-[var(--muted-fg)]">
          {t.hero.kicker}
        </p>
      </motion.div>
    </section>
  );
}
