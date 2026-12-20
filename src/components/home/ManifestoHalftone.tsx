import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, MousePointer2 } from 'lucide-react';
import { useLocale } from '@/context';
import { useCopyToClipboard } from '@/hooks';
import { getTranslation } from '@/data/i18n';
import { SERVER_INFO } from '@/data/server';

/**
 * 5x7 crisp voxel pixel matrix for "LACONIO"
 * Honors both wtmelon.store's giant dot-matrix halftone "СТАНДАРТИ" band
 * and Minecraft's iconic blocky voxel DNA.
 */
const LETTER_GLYPHS: Record<string, string[]> = {
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
};

const WORD = 'LACONIO';

interface DotCell {
  x: number;
  y: number;
  active: boolean;
  tone: 'orange' | 'amber' | 'emerald' | 'ink' | 'ghost';
  radius: number;
}

export function ManifestoHalftone() {
  const { locale } = useLocale();
  const { copied, copy } = useCopyToClipboard();
  const t = getTranslation(locale);

  const { dots, viewW, viewH } = useMemo(() => {
    const letterW = 5;
    const letterH = 7;
    const gap = 1;
    const padX = 2;
    const padY = 1;
    const step = 18;

    const totalCols = WORD.length * letterW + (WORD.length - 1) * gap + padX * 2;
    const totalRows = letterH + padY * 2;

    const cells: DotCell[] = [];

    for (let r = 0; r < totalRows; r++) {
      for (let c = 0; c < totalCols; c++) {
        let active = false;
        let letterIdx = -1;

        const innerR = r - padY;
        const innerC = c - padX;

        if (innerR >= 0 && innerR < letterH && innerC >= 0) {
          const stride = letterW + gap;
          const idx = Math.floor(innerC / stride);
          const localC = innerC % stride;
          if (idx < WORD.length && localC < letterW) {
            const ch = WORD[idx];
            const glyph = LETTER_GLYPHS[ch];
            if (glyph && glyph[innerR][localC] === '1') {
              active = true;
              letterIdx = idx;
            }
          }
        }

        let tone: DotCell['tone'] = 'ghost';
        let radius = 2.6;

        if (active) {
          // Harmonious wtmelon-style tri-tone halftone palette:
          // Laconio molten orange (#FF7E00), gold amber (#FFA800), emerald (#019249), and deep ink
          const hash = (r * 13 + c * 7 + letterIdx * 5) % 11;
          if (letterIdx === 0 || letterIdx === 6) {
            tone = hash % 3 === 0 ? 'amber' : 'orange';
          } else if (letterIdx === 3) {
            tone = hash % 2 === 0 ? 'emerald' : 'orange';
          } else if (hash === 0 || hash === 4) {
            tone = 'emerald';
          } else if (hash === 2 || hash === 7) {
            tone = 'ink';
          } else if (hash === 5) {
            tone = 'amber';
          } else {
            tone = 'orange';
          }
          // Subtle halftone dot-size breathing across rows
          radius = r % 2 === 0 ? 6.6 : 5.9;
        }

        cells.push({
          x: c * step + step / 2,
          y: r * step + step / 2,
          active,
          tone,
          radius,
        });
      }
    }

    return {
      dots: cells,
      viewW: totalCols * step,
      viewH: totalRows * step,
    };
  }, []);

  const handleCopyTag = () => {
    void copy(SERVER_INFO.ip, {
      toastTitle: t.nav.copyIpToast,
      toastDescription: `${SERVER_INFO.platform} ${SERVER_INFO.version}`,
    });
  };

  const upperLead =
    locale === 'uk'
      ? 'МИ БУДУЄМО НОВІ СТАНДАРТИ'
      : locale === 'en'
        ? 'WE REWRITE THE RULES OF'
        : 'МЫ СОЗДАЁМ НОВЫЕ СТАНДАРТЫ';

  return (
    <section
      aria-label="Laconio Manifesto"
      className="relative overflow-hidden border-t border-[var(--border)]/70 bg-[var(--bg-canvas)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          {/* Centered Uppercase Eyebrow Badge */}
          <span className="eyebrow-kicker inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 text-[var(--brand-action)] dark:text-[var(--brand-amber)] shadow-[0_8px_20px_-14px_rgba(23,23,21,0.2)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-orange)]" />
            {t.home.manifestoBadge}
          </span>

          <p className="mt-7 text-[clamp(0.95rem,1.6vw,1.35rem)] font-bold uppercase tracking-[0.22em] text-[var(--ink)]/80">
            {upperLead}
          </p>

          {/* Giant Dot-Matrix Halftone Display Wordmark + Floating Cursor Tag */}
          <div className="relative mt-5 w-full max-w-[1060px] py-2 sm:py-4">
            <svg
              viewBox={`0 0 ${viewW} ${viewH}`}
              role="img"
              aria-label="LACONIO"
              className="mx-auto h-auto w-full select-none"
            >
              {dots.map((dot, idx) => {
                if (!dot.active) {
                  return (
                    <circle
                      key={idx}
                      cx={dot.x}
                      cy={dot.y}
                      r={dot.radius}
                      className="fill-[var(--ink)]/[0.06] dark:fill-white/[0.07]"
                    />
                  );
                }

                const fillClass =
                  dot.tone === 'orange'
                    ? 'fill-[#FF7E00]'
                    : dot.tone === 'amber'
                      ? 'fill-[#FFA800]'
                      : dot.tone === 'emerald'
                        ? 'fill-[#019249] dark:fill-emerald-400'
                        : 'fill-[var(--ink)]';

                return (
                  <rect
                    key={idx}
                    x={dot.x - dot.radius}
                    y={dot.y - dot.radius}
                    width={dot.radius * 2}
                    height={dot.radius * 2}
                    rx={dot.radius * 0.48}
                    className={fillClass}
                  />
                );
              })}
            </svg>

            {/* Playful Floating Cursor-Tag Pill (wtmelon ➤ badge homage) */}
            <motion.button
              type="button"
              onClick={handleCopyTag}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--ink)] px-4 py-2 text-[13px] font-semibold text-[var(--bg-canvas)] shadow-[0_14px_30px_-14px_rgba(23,23,21,0.45)] cursor-pointer sm:absolute sm:right-[6%] sm:-bottom-2 sm:mt-0 sm:rotate-[-2deg]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <MousePointer2 className="h-3.5 w-3.5 fill-[#FF7E00] text-[#FF7E00]" />
              )}
              <span className="font-mono tracking-tight">
                {copied ? t.hero.copiedLabel : SERVER_INFO.ip}
              </span>
            </motion.button>
          </div>

          {/* Editorial Manifesto Statement & Caption */}
          <h2 className="mt-9 max-w-[780px] text-[clamp(1.45rem,2.4vw,2.15rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-[var(--ink)] [text-wrap:balance]">
            {t.home.manifestoTitle}
          </h2>

          <p className="mt-4 max-w-[660px] text-[15px] sm:text-[16px] leading-[1.6] text-[var(--muted-fg)] [text-wrap:balance]">
            {t.home.manifestoSubtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
