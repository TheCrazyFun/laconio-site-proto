import { Check, Sparkles, Zap } from 'lucide-react';
import { AmbientTile, StatusPill } from '@/components/ui';
import { useLocale, useRouter } from '@/context';
import type { CatalogProduct } from '@/data/catalog';
import { getTranslation } from '@/data/i18n';

export interface ProductCardProps {
  product: CatalogProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { locale, formatPrice, formatSecondaryPrice } = useLocale();
  const { navigate } = useRouter();
  const t = getTranslation(locale).catalog;

  const openProduct = () => {
    navigate(`/product/${product.slug}`);
  };

  const statusText =
    locale === 'uk' ? 'У наявності' : locale === 'en' ? 'In stock' : 'В наличии';

  const bottomBadge = (() => {
    if (product.discountPercent) {
      return (
        <StatusPill tone="crimson" size="xs">
          −{product.discountPercent}%
        </StatusPill>
      );
    }
    if (product.tags.includes('forever')) {
      return (
        <StatusPill tone="amber" size="xs" icon={<Sparkles className="h-3 w-3" />}>
          {locale === 'en' ? 'Forever' : 'Навсегда'}
        </StatusPill>
      );
    }
    if (product.category === 'currency') {
      return (
        <StatusPill tone="emerald" size="xs">
          1 ₴ = 2 Ł
        </StatusPill>
      );
    }
    if (product.featured) {
      return (
        <StatusPill tone="orange" size="xs">
          {locale === 'en' ? 'Popular' : 'Хит'}
        </StatusPill>
      );
    }
    return null;
  })();

  const metaSummary = (() => {
    if (product.category === 'subscriptions') {
      const plan = product.plans.find((p) => p.id === product.defaultPlanId) ?? product.plans[0];
      const termCount = plan?.terms.length ?? 1;
      const cmdCount = plan?.commands?.length ?? 18;
      if (locale === 'en') return `${termCount} terms · ${cmdCount} cmds`;
      return `${termCount === 1 ? 'Навсегда' : `${termCount} срока`} · ${cmdCount} команд`;
    }
    if (product.slotCount) {
      return `${product.slotCount} ${t.slotsLabel}`;
    }
    if (product.category === 'currency') {
      return 'Monobank · 1 мин';
    }
    return `${product.plans.length} ${t.plansLabel}`;
  })();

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
      className="group flex flex-col text-left outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--brand-emerald)] focus-visible:ring-offset-4 focus-visible:rounded-[24px]"
    >
      {/* Borderless 4:3 ambient-glow tile */}
      <AmbientTile
        image={product.image}
        alt={product.name}
        tint={product.tint}
        size="md"
        className="rounded-[22px]"
        topLeft={
          <>
            <StatusPill tone="emerald" size="xs" icon={<Check className="h-3 w-3 stroke-[2.6]" />}>
              {statusText}
            </StatusPill>
            <StatusPill tone="info" size="xs" icon={<Zap className="h-3 w-3" />}>
              {product.deliveryLabel}
            </StatusPill>
          </>
        }
        bottomRight={bottomBadge}
        hoverAction={
          <span className="flex h-11 w-full items-center justify-center rounded-full bg-[var(--ink)] text-[14px] font-semibold text-[var(--bg-canvas)] shadow-lg">
            {t.configureCta}
          </span>
        }
      />

      {/* Transparent editorial footer (wtmelon signature — no box border) */}
      <div className="mt-3 flex flex-1 flex-col px-0.5">
        <h3 className="text-[15.5px] font-semibold leading-snug tracking-[-0.015em] text-[var(--ink)] transition-colors group-hover:text-[var(--brand-action)]">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-[1.45] text-[var(--muted-fg)]">
          {product.shortTagline}
        </p>

        <div className="mt-auto flex items-baseline justify-between gap-2 pt-3">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            {product.category === 'subscriptions' && (
              <span className="text-[12px] text-[var(--muted-fg)]">{t.fromPrefix}</span>
            )}
            <span className="tabular-nums text-[17px] font-bold tracking-[-0.02em] text-[var(--ink)]">
              {formatPrice(product.fromLakoin)}
            </span>
            {product.originalLakoin ? (
              <span className="tabular-nums text-[12.5px] text-[var(--muted-fg)] line-through">
                {formatPrice(product.originalLakoin)}
              </span>
            ) : (
              <span className="tabular-nums text-[12px] text-[var(--muted-fg)]">
                {formatSecondaryPrice(product.fromLakoin)}
              </span>
            )}
          </div>
          <span className="tabular-nums shrink-0 text-[12px] text-[var(--muted-fg)]">
            {metaSummary}
          </span>
        </div>
      </div>
    </article>
  );
}
