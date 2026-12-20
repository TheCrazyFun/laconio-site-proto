import type { CSSProperties } from 'react';
import { ArrowRight, Check, Sparkles, Zap } from 'lucide-react';
import { StatusPill } from '@/components/ui';
import { useLocale, useRouter } from '@/context';
import type { CatalogProduct } from '@/data/catalog';
import { getTranslation } from '@/data/i18n';

export interface ProductListRowProps {
  product: CatalogProduct;
}

export function ProductListRow({ product }: ProductListRowProps) {
  const { locale, formatPrice, formatSecondaryPrice } = useLocale();
  const { navigate } = useRouter();
  const t = getTranslation(locale).catalog;

  const openProduct = () => navigate(`/product/${product.slug}`);
  const statusText =
    locale === 'uk' ? 'У наявності' : locale === 'en' ? 'In stock' : 'В наличии';

  const thumbStyle = { '--tile-tint': product.tint } as CSSProperties;

  return (
    <article
      onClick={openProduct}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProduct();
        }
      }}
      role="button"
      tabIndex={0}
      className="group flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 transition-all hover:border-[var(--border-strong)] hover:shadow-[0_12px_30px_-18px_rgba(23,23,21,0.18)] sm:flex-row sm:items-center cursor-pointer"
    >
      {/* 64x64 ambient icon thumbnail */}
      <div
        style={thumbStyle}
        className="ambient-tile-bg flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl p-2"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Main metadata */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink)] group-hover:text-[var(--brand-action)] transition-colors">
            {product.name}
          </h3>
          <StatusPill tone="emerald" size="xs" icon={<Check className="h-3 w-3 stroke-[2.5]" />}>
            {statusText}
          </StatusPill>
          <StatusPill tone="info" size="xs" icon={<Zap className="h-3 w-3" />}>
            {product.deliveryLabel}
          </StatusPill>
          {product.discountPercent && (
            <StatusPill tone="crimson" size="xs">
              −{product.discountPercent}%
            </StatusPill>
          )}
          {product.tags.includes('forever') && (
            <StatusPill tone="amber" size="xs" icon={<Sparkles className="h-3 w-3" />}>
              {locale === 'en' ? 'Forever' : 'Навсегда'}
            </StatusPill>
          )}
        </div>
        <p className="mt-1 line-clamp-2 text-[13.5px] leading-[1.5] text-[var(--muted-fg)]">
          {product.description}
        </p>
      </div>

      {/* Right price + CTA */}
      <div className="flex items-center justify-between gap-4 border-t border-[var(--border)] pt-3 sm:flex-col sm:items-end sm:justify-center sm:border-t-0 sm:pt-0 sm:pl-4">
        <div className="text-left sm:text-right">
          <div className="flex items-baseline gap-1.5 sm:justify-end">
            {product.category === 'subscriptions' && (
              <span className="text-[12px] text-[var(--muted-fg)]">{t.fromPrefix}</span>
            )}
            <span className="tabular-nums text-[21px] font-bold tracking-[-0.025em] text-[var(--ink)]">
              {formatPrice(product.fromLakoin)}
            </span>
          </div>
          <p className="tabular-nums text-[12px] text-[var(--muted-fg)]">
            {formatSecondaryPrice(product.fromLakoin)}
          </p>
        </div>

        <span className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 text-[13px] font-semibold text-[var(--bg-canvas)] transition-transform group-hover:translate-x-0.5">
          <span>{t.configureCta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </article>
  );
}
