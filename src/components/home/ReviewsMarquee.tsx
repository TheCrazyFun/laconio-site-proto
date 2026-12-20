import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { PillButton } from '@/components/ui';
import { useLocale } from '@/context';
import { getTranslation } from '@/data/i18n';
import { COMMUNITY_REVIEWS, SERVER_INFO, type CommunityReview } from '@/data/server';

function ReviewCard({ review }: { review: CommunityReview }) {
  const initial = review.author.trim().charAt(0).toUpperCase() || 'L';
  const isTelegram = review.source === 'Telegram';

  return (
    <article className="rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[0_10px_28px_-20px_rgba(23,23,21,0.2)]">
      {/* Top Row: 5 Amber Stars + Source Pill */}
      <div className="flex items-center justify-between gap-2">
        <div
          className="flex items-center gap-0.5"
          aria-label={`${review.rating} / 5`}
        >
          {Array.from({ length: review.rating }).map((_, idx) => (
            <Star
              key={idx}
              className="h-3.5 w-3.5 fill-[#FF9900] text-[#FF9900]"
            />
          ))}
        </div>

        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
            isTelegram
              ? 'border-sky-500/20 bg-sky-500/12 text-[#1D67A3] dark:border-sky-400/25 dark:bg-sky-400/14 dark:text-sky-300'
              : 'border-indigo-500/20 bg-indigo-500/12 text-[#4F46E5] dark:border-indigo-400/25 dark:bg-indigo-400/14 dark:text-indigo-300'
          }`}
        >
          {review.source}
        </span>
      </div>

      {/* Quote Body */}
      <p className="mt-3.5 text-[13.5px] leading-[1.58] text-[var(--ink)]/90">
        «{review.text}»
      </p>

      {/* Hairline Divider & Player Footer */}
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-emerald-dark)] text-[13px] font-bold text-white"
          >
            {initial}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-semibold text-[var(--ink)]">
              {review.author}
            </p>
            <p className="truncate text-[11.5px] text-[var(--muted-fg)]">
              {review.role}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

function MarqueeColumn({
  reviews,
  direction,
  durationSec,
  className = '',
}: {
  reviews: CommunityReview[];
  direction: 'up' | 'down';
  durationSec: number;
  className?: string;
}) {
  const doubled = [...reviews, ...reviews];
  const animClass = direction === 'up' ? 'reviews-col-up' : 'reviews-col-down';

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`flex flex-col gap-4 ${animClass}`}
        style={{ '--marquee-duration': `${durationSec}s` } as CSSProperties}
      >
        {doubled.map((review, index) => (
          <ReviewCard key={`${review.id}-${index}`} review={review} />
        ))}
      </div>
    </div>
  );
}

export function ReviewsMarquee() {
  const { locale } = useLocale();
  const t = getTranslation(locale);

  const col0 = COMMUNITY_REVIEWS.filter((r) => r.column === 0);
  const col1 = COMMUNITY_REVIEWS.filter((r) => r.column === 1);
  const col2 = COMMUNITY_REVIEWS.filter((r) => r.column === 2);

  return (
    <section
      aria-label={t.home.reviewsKicker}
      className="bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1376px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 35% Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <p className="eyebrow-kicker text-[var(--brand-emerald)] dark:text-emerald-400">
              {t.home.reviewsKicker}
            </p>

            <h2 className="display-h2-md mt-3.5 text-[var(--ink)]">{t.home.reviewsTitle}</h2>

            <p className="mt-4 text-[15px] leading-[1.6] text-[var(--muted-fg)]">
              {t.home.reviewsSubtitle}
            </p>

            {/* Compact Trust Rating Pill */}
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-[13px] font-semibold text-[var(--ink)] shadow-[0_8px_20px_-14px_rgba(23,23,21,0.2)]">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#FF9900] text-[#FF9900]" />
                ))}
              </div>
              <span className="tabular-nums">5.0</span>
              <span className="text-[var(--muted-fg)]">· Discord & Telegram</span>
            </div>

            <div className="mt-8">
              <PillButton
                as="a"
                href={SERVER_INFO.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ink"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                {t.home.ctaStripSecondary}
              </PillButton>
            </div>
          </motion.div>

          {/* Right 65% 3-Column Vertical Auto-Scrolling Marquee */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="reviews-marquee-mask relative h-[540px] sm:h-[600px] overflow-hidden">
              {/* Mobile single-column stream (6 mixed reviews) */}
              <div className="grid h-full grid-cols-1 gap-4 sm:hidden">
                <MarqueeColumn
                  reviews={COMMUNITY_REVIEWS.slice(0, 6)}
                  direction="up"
                  durationSec={44}
                />
              </div>

              {/* Tablet 2-column & Desktop 3-column opposing-direction streams */}
              <div className="hidden h-full grid-cols-2 gap-4 sm:grid xl:grid-cols-3">
                <MarqueeColumn reviews={col0} direction="up" durationSec={36} />
                <MarqueeColumn reviews={col1} direction="down" durationSec={42} />
                <MarqueeColumn
                  reviews={col2}
                  direction="up"
                  durationSec={39}
                  className="hidden xl:block"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
