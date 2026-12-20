import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronRight,
  Coins,
  Maximize2,
  Minus,
  Package,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import {
  ImageZoomModal,
  ProductCard,
  SubscriptionComparator,
} from '@/components/store';
import { AmbientTile, PillButton, StatusPill } from '@/components/ui';
import { useCart, useLocale, useRouter, useToast } from '@/context';
import {
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
  type ProductPlanOption,
  type ProductTermOption,
} from '@/data/catalog';
import { getTranslation } from '@/data/i18n';
import { useCopyToClipboard } from '@/hooks';

const SUBSCRIPTION_MEDIA: Record<string, { image: string; tint: string }> = {
  lite: { image: './assets/generated/sub-lite.png', tint: '#F59E0B' },
  pro: { image: './assets/generated/sub-pro.png', tint: '#FF7E00' },
  full: { image: './assets/generated/sub-full.png', tint: '#D97706' },
};

export function ProductPage() {
  const { locale, formatPrice, formatSecondaryPrice, toUah } = useLocale();
  const { slug, navigate } = useRouter();
  const { addItem } = useCart();
  const { pushToast } = useToast();
  const { copy } = useCopyToClipboard();
  const t = getTranslation(locale).product;
  const tCat = getTranslation(locale).catalog;

  const product = useMemo(() => {
    if (!slug) return getProductBySlug('pro') ?? CATALOG_PRODUCTS[0];
    return getProductBySlug(slug);
  }, [slug]);

  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    () => product?.defaultPlanId ?? product?.plans[0]?.id ?? '',
  );
  const [selectedTermId, setSelectedTermId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [contentsExpanded, setContentsExpanded] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Reset local configurator selections whenever route slug changes
  useEffect(() => {
    if (!product) return;
    const defPlan =
      product.plans.find((p) => p.id === product.defaultPlanId) ?? product.plans[0];
    setSelectedPlanId(defPlan?.id ?? '');
    setSelectedTermId(defPlan?.terms[0]?.id ?? '');
    setQuantity(1);
    setOpenFaqIndex(0);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="mx-auto flex max-w-[680px] flex-col items-center px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--muted)] text-[var(--muted-fg)]">
          <Package className="h-8 w-8" />
        </div>
        <h1 className="mt-5 text-[30px] font-bold tracking-[-0.03em] text-[var(--ink)]">
          {locale === 'uk'
            ? 'Товар не знайдено'
            : locale === 'en'
              ? 'Product not found'
              : 'Товар не найден'}
        </h1>
        <p className="mt-2 text-[15px] text-[var(--muted-fg)]">
          {locale === 'uk'
            ? 'Можливо, посилання застаріло — оберіть потрібний набір у каталозі Laconio.'
            : locale === 'en'
              ? 'The link may be outdated — browse all 32 authentic items in the Laconio store.'
              : 'Возможно, ссылка устарела — выберите нужный набор или подписку в каталоге Laconio.'}
        </p>
        <div className="mt-6">
          <PillButton
            variant="ink"
            size="md"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate('/catalog')}
          >
            {t.backToCatalog}
          </PillButton>
        </div>
      </div>
    );
  }

  const activePlan: ProductPlanOption =
    product.plans.find((p) => p.id === selectedPlanId) ?? product.plans[0];

  const activeTerm: ProductTermOption =
    activePlan.terms.find((term) => term.id === selectedTermId) ?? activePlan.terms[0];

  const handlePlanChange = (planId: string) => {
    setSelectedPlanId(planId);
    const nextPlan = product.plans.find((p) => p.id === planId);
    if (nextPlan?.terms[0]) {
      setSelectedTermId(nextPlan.terms[0].id);
    }
  };

  // Dynamic visual preview when switching between Lite / Pro / Full inside the configurator
  const activeVisual =
    product.category === 'subscriptions' && SUBSCRIPTION_MEDIA[activePlan.id]
      ? SUBSCRIPTION_MEDIA[activePlan.id]
      : { image: product.image, tint: product.tint };

  const categoryMeta = CATALOG_CATEGORIES.find((c) => c.id === product.category);
  const relatedProducts = useMemo(() => getRelatedProducts(product, 4), [product]);

  const unitLakoin = activeTerm.lakoin;
  const lineLakoin = unitLakoin * quantity;
  const lineOriginalLakoin = activeTerm.originalLakoin
    ? activeTerm.originalLakoin * quantity
    : undefined;
  const lineSavingsLakoin =
    lineOriginalLakoin && lineOriginalLakoin > lineLakoin
      ? lineOriginalLakoin - lineLakoin
      : 0;
  const lineUah = toUah(lineLakoin);

  const buildCartPayload = () => ({
    productId: product.id,
    slug: product.slug,
    title: product.category === 'subscriptions' ? activePlan.name : product.name,
    image: activeVisual.image,
    tint: activeVisual.tint,
    planId: activePlan.id,
    planLabel: activePlan.name,
    termId: activeTerm.id,
    termLabel: activeTerm.label,
    unitLakoin,
    originalLakoin: activeTerm.originalLakoin,
    deliveryLabel: activePlan.deliveryLabel,
    quantity,
  });

  const handleAddToCart = () => {
    addItem(buildCartPayload());
    pushToast({
      title: t.addedToast,
      description: `${activePlan.name} · ${activeTerm.label} ×${quantity}`,
      tone: 'success',
    });
  };

  const handleBuyNow = () => {
    addItem(buildCartPayload());
    navigate('/cart');
  };

  const handleShare = () => {
    void copy(window.location.href, {
      toastTitle: tCat.shareCopied,
    });
  };

  const iconThumbStyle = { '--tile-tint': activeVisual.tint } as CSSProperties;

  return (
    <div className="mx-auto w-full max-w-[1360px] px-4 pt-5 pb-24 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--muted-fg)]"
      >
        <button
          type="button"
          onClick={() => navigate('/catalog')}
          className="inline-flex items-center gap-1.5 font-medium text-[var(--muted-fg)] transition-colors hover:text-[var(--ink)] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t.backToCatalog}</span>
        </button>
        <ChevronRight className="h-3.5 w-3.5 opacity-50" />
        {categoryMeta && (
          <>
            <button
              type="button"
              onClick={() => navigate(`/catalog?category=${categoryMeta.id}`)}
              className="transition-colors hover:text-[var(--ink)] cursor-pointer"
            >
              {categoryMeta.label}
            </button>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" />
          </>
        )}
        <span className="font-medium text-[var(--ink)]">{product.name}</span>
      </nav>

      {/* Top 2-Column Hero Split */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Left: Giant 4:3 ambient-glow showcase tile */}
        <AmbientTile
          image={activeVisual.image}
          alt={activePlan.name}
          tint={activeVisual.tint}
          size="lg"
          aspectClassName="aspect-[4/3] max-h-[380px]"
          className="rounded-[30px]"
          topLeft={
            <>
              <StatusPill tone="emerald" size="sm" icon={<Check className="h-3.5 w-3.5 stroke-[2.6]" />}>
                {t.statusActive}
              </StatusPill>
              <StatusPill tone="info" size="sm" icon={<Zap className="h-3.5 w-3.5" />}>
                {activePlan.deliveryLabel}
              </StatusPill>
            </>
          }
          bottomRight={
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomOpen(true);
              }}
              aria-label="Zoom preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#171715] shadow-md transition-transform hover:scale-105 cursor-pointer"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          }
          onClick={() => setZoomOpen(true)}
        />

        {/* Right: Editorial identity & overview */}
        <div>
          <div className="flex items-center gap-3.5">
            <div
              style={iconThumbStyle}
              className="ambient-tile-bg flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl p-2 shadow-sm"
            >
              <img
                src={activeVisual.image}
                alt=""
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              {categoryMeta && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--muted)] px-2.5 py-0.5 text-[11.5px] font-semibold text-[var(--muted-fg)]">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: categoryMeta.accent }}
                  />
                  {categoryMeta.label}
                </span>
              )}
              <h1 className="mt-1 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.045em] text-[var(--ink)]">
                {product.category === 'subscriptions' ? activePlan.name : product.name}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-[17px] font-medium leading-snug text-[var(--ink)]">
            {product.category === 'subscriptions' ? activePlan.subtitle : product.shortTagline}
          </p>

          <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
            <span className="text-[13px] font-medium text-[var(--muted-fg)]">
              {tCat.fromPrefix}
            </span>
            <span className="tabular-nums text-[28px] font-bold tracking-[-0.03em] text-[var(--ink)]">
              {formatPrice(activePlan.fromLakoin)}
            </span>
            <span className="tabular-nums text-[14px] font-medium text-[var(--muted-fg)]">
              ({formatSecondaryPrice(activePlan.fromLakoin)})
            </span>
            {activeTerm.badge && (
              <StatusPill tone="emerald" size="sm">
                {activeTerm.badge}
              </StatusPill>
            )}
          </div>

          <p className="mt-4 text-[15px] leading-[1.6] text-[var(--muted-fg)]">
            {product.description}
          </p>

          {product.category === 'currency' && (
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-[13px] text-[var(--ink)]">
              <Coins className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-action)]" />
              <span>{t.customAmountNote}</span>
            </div>
          )}
        </div>
      </section>

      {/* Lower 2-Column Configurator */}
      <section className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
        {/* Left Column: Selectable Plan Radio Cards + Expandable Kit / Commands Breakdown */}
        <div className="space-y-6">
          <div>
            <h2 className="mb-3.5 text-[18px] font-bold tracking-[-0.02em] text-[var(--ink)]">
              {t.choosePlan}
            </h2>

            <div className="space-y-3">
              {product.plans.map((plan) => {
                const selected = plan.id === activePlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => handlePlanChange(plan.id)}
                    aria-pressed={selected}
                    className={`w-full rounded-[24px] bg-[var(--card)] p-5 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-2 border-[var(--ink)] shadow-[0_12px_32px_-20px_rgba(23,23,21,0.28)]'
                        : 'border border-[var(--border)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            selected
                              ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg-canvas)]'
                              : 'border-[var(--border-strong)] bg-transparent'
                          }`}
                        >
                          {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[16px] font-bold tracking-[-0.015em] text-[var(--ink)]">
                              {plan.name}
                            </span>
                            {plan.badge && (
                              <StatusPill tone="orange" size="xs">
                                {plan.badge}
                              </StatusPill>
                            )}
                          </div>
                          <p className="mt-1 text-[13.5px] leading-[1.45] text-[var(--muted-fg)]">
                            {plan.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <div className="tabular-nums text-[16px] font-bold text-[var(--ink)]">
                          {formatPrice(plan.fromLakoin)}
                        </div>
                        <div className="tabular-nums text-[11.5px] text-[var(--muted-fg)]">
                          {formatSecondaryPrice(plan.fromLakoin)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5 pl-8">
                      <StatusPill tone="emerald" size="xs">
                        {t.statusActive}
                      </StatusPill>
                      <StatusPill tone="info" size="xs">
                        {plan.deliveryLabel}
                      </StatusPill>
                      <StatusPill tone="neutral" size="xs">
                        {plan.warrantyLabel}
                      </StatusPill>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expandable "What's inside / Included commands" breakdown */}
          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] overflow-hidden">
            <button
              type="button"
              onClick={() => setContentsExpanded((v) => !v)}
              aria-expanded={contentsExpanded}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left cursor-pointer hover:bg-[var(--muted)]/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                {activePlan.commands ? (
                  <Terminal className="h-4.5 w-4.5 text-[var(--brand-action)]" />
                ) : (
                  <Package className="h-4.5 w-4.5 text-[var(--brand-action)]" />
                )}
                <span className="text-[15px] font-bold text-[var(--ink)]">
                  {activePlan.commands ? t.commandsTitle : t.kitContentsTitle}
                </span>
                {product.slotCount && (
                  <span className="tabular-nums rounded-full bg-[var(--muted)] px-2.5 py-0.5 text-[11.5px] font-semibold text-[var(--muted-fg)]">
                    {product.slotCount} {tCat.slotsLabel}
                  </span>
                )}
              </div>
              <ChevronDown
                className={`h-4.5 w-4.5 text-[var(--muted-fg)] transition-transform ${
                  contentsExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            {contentsExpanded && (
              <div className="border-t border-[var(--border)] px-5 py-4 space-y-3">
                {activePlan.kitSummary && (
                  <p className="rounded-xl bg-[var(--muted)] px-3.5 py-2.5 text-[13px] leading-[1.5] text-[var(--ink)]">
                    {activePlan.kitSummary}
                  </p>
                )}

                {activePlan.commands ? (
                  <ul className="space-y-1.5">
                    {activePlan.commands.map((cmd) => {
                      const [cmdPart, ...rest] = cmd.split(' — ');
                      return (
                        <li
                          key={cmd}
                          className="flex items-start gap-2 text-[13px] leading-[1.5] text-[var(--muted-fg)]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-emerald)] stroke-[2.5]" />
                          <span>
                            {rest.length > 0 ? (
                              <>
                                <code className="rounded bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[12px] font-semibold text-[var(--brand-action)]">
                                  {cmdPart}
                                </code>{' '}
                                — {rest.join(' — ')}
                              </>
                            ) : (
                              cmd
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <ul className="space-y-2">
                    {product.highlights.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 text-[13.5px] leading-[1.5] text-[var(--ink)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-emerald)] stroke-[2.6]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Sticky wtmelon Configuration Panel */}
        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 lg:sticky lg:top-[98px] shadow-[0_18px_48px_-34px_rgba(23,23,21,0.22)]">
          {/* 1. Selected Plan Header + Share */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[var(--ink)]">
                {activePlan.name}
              </h2>
              <p className="mt-1 text-[13.5px] leading-snug text-[var(--muted-fg)]">
                {activePlan.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] px-3.5 text-[12.5px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--muted)] cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{t.shareBtn}</span>
            </button>
          </div>

          {/* 2. Term Selector Grid */}
          <div className="mt-6">
            <h3 className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
              {t.chooseTerm}
            </h3>
            <div
              className={`grid gap-2.5 ${
                activePlan.terms.length === 1
                  ? 'grid-cols-1'
                  : activePlan.terms.length === 2
                    ? 'grid-cols-2'
                    : 'grid-cols-2 sm:grid-cols-3'
              }`}
            >
              {activePlan.terms.map((term) => {
                const selected = term.id === activeTerm.id;
                return (
                  <button
                    key={term.id}
                    type="button"
                    onClick={() => setSelectedTermId(term.id)}
                    aria-pressed={selected}
                    className={`flex min-h-[96px] flex-col justify-between rounded-[20px] p-3.5 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-2 border-[var(--ink)] bg-[var(--bg-canvas)]'
                        : 'border border-[var(--border)] bg-[var(--card)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[13.5px] font-semibold text-[var(--ink)]">
                        {term.label}
                      </span>
                      {term.badge ? (
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-[#006E37] dark:text-emerald-300">
                          {term.badge}
                        </span>
                      ) : (
                        <span
                          className={`h-2 w-2 rounded-full ${
                            selected ? 'bg-[var(--brand-emerald)]' : 'bg-[var(--border-strong)]'
                          }`}
                        />
                      )}
                    </div>

                    <div className="mt-3">
                      <div className="flex items-baseline gap-1.5">
                        <span className="tabular-nums text-[19px] font-bold tracking-[-0.02em] text-[var(--ink)]">
                          {formatPrice(term.lakoin)}
                        </span>
                        {term.originalLakoin && (
                          <span className="tabular-nums text-[12px] text-[var(--muted-fg)] line-through">
                            {formatPrice(term.originalLakoin)}
                          </span>
                        )}
                      </div>
                      <p className="tabular-nums mt-0.5 text-[11.5px] text-[var(--muted-fg)]">
                        {term.perMonthLakoin && term.id.includes('90d')
                          ? `≈ ${formatPrice(term.perMonthLakoin)} / 30д`
                          : formatSecondaryPrice(term.lakoin)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. 3-Column Fact Strip */}
          <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-[var(--border)] bg-[var(--muted)]/60 p-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
                {t.factStatus}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[12.5px] font-semibold text-[#006E37] dark:text-emerald-300">
                <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                <span>{t.statusActive}</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
                {t.factDelivery}
              </p>
              <p className="mt-0.5 text-[12.5px] font-semibold text-[var(--ink)]">
                /donate · ~1 мин
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
                {t.factWarranty}
              </p>
              <p className="tabular-nums mt-0.5 text-[12.5px] font-semibold text-[var(--ink)]">
                1 ₴ = 2 Ł
              </p>
            </div>
          </div>

          {/* 4. 2-Column Emerald Perks Checklist */}
          <div className="mt-5">
            <h3 className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
              {t.perksTitle}
            </h3>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {activePlan.perks.slice(0, 6).map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-2 text-[13px] leading-[1.4] text-[var(--ink)]"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-[#006E37] dark:text-emerald-300">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. 3-Column Price & Savings Strip */}
          <div className="mt-6 grid grid-cols-3 items-center gap-2 border-t border-b border-[var(--border)] py-4">
            <div>
              <p className="text-[11.5px] font-medium text-[var(--muted-fg)]">
                {lineOriginalLakoin ? t.regularPrice : t.approxUah}
              </p>
              <p
                className={`tabular-nums mt-0.5 text-[16px] font-semibold ${
                  lineOriginalLakoin
                    ? 'text-[var(--muted-fg)] line-through'
                    : 'text-[var(--ink)]'
                }`}
              >
                {lineOriginalLakoin ? formatPrice(lineOriginalLakoin) : `${lineUah} ₴`}
              </p>
            </div>

            <div className="text-center">
              <p className="text-[11.5px] font-medium text-[var(--muted-fg)]">{t.ourPrice}</p>
              <div className="mt-0.5 flex flex-wrap items-center justify-center gap-1.5">
                <span className="tabular-nums text-[clamp(1.375rem,3vw,2rem)] font-bold leading-none tracking-[-0.03em] text-[var(--ink)]">
                  {formatPrice(lineLakoin)}
                </span>
                {activeTerm.discountPercent && (
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-[#006E37] dark:text-emerald-300">
                    −{activeTerm.discountPercent}%
                  </span>
                )}
              </div>
            </div>

            <div className="text-right">
              <p className="text-[11.5px] font-medium text-[var(--muted-fg)]">
                {lineSavingsLakoin > 0 ? t.yourSavings : 'Monobank'}
              </p>
              <p className="tabular-nums mt-0.5 text-[16px] font-bold text-[#006E37] dark:text-emerald-300">
                {lineSavingsLakoin > 0 ? formatPrice(lineSavingsLakoin) : `≈ ${lineUah} ₴`}
              </p>
            </div>
          </div>

          {/* 6. Action Row: Buy Now | Quantity Stepper | Add to Cart */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_auto_1fr]">
            <button
              type="button"
              onClick={handleBuyNow}
              className="wm-cta-lift inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 text-[14.5px] font-semibold text-[var(--bg-canvas)] hover:opacity-92 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>{t.buyNow}</span>
            </button>

            {/* Pill quantity stepper */}
            <div className="inline-flex h-14 items-center justify-between gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-canvas)] px-2 sm:justify-center">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--muted)] disabled:opacity-35 cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="tabular-nums min-w-6 text-center text-[15px] font-bold text-[var(--ink)]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--muted)] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="wm-cta-lift inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent px-5 text-[14.5px] font-semibold text-[var(--ink)] hover:bg-[var(--muted)] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{t.addToCart}</span>
            </button>
          </div>

          <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[12px] text-[var(--muted-fg)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--brand-emerald)]" />
            <span>Monobank · Автозачисление по нику за 1 минуту</span>
          </p>
        </div>
      </section>

      {/* Subscription Tier Comparison Table (subscriptions only) */}
      {product.category === 'subscriptions' && (
        <div className="mt-14">
          <SubscriptionComparator
            activePlanId={activePlan.id}
            onSelectPlan={handlePlanChange}
          />
        </div>
      )}

      {/* Product-Scoped Mini-FAQ Accordion (wtmelon signature orange × toggle) */}
      {product.faqs.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-[24px] font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-[28px]">
            {t.faqTitle}
          </h2>
          <div className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--card)] divide-y divide-[var(--border)]">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.q} className="px-5 py-4 sm:px-7 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[15.5px] font-semibold text-[var(--ink)] sm:text-[16.5px]">
                      {faq.q}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? 'bg-[var(--brand-orange)] text-white'
                          : 'bg-[var(--muted)] text-[var(--ink)]'
                      }`}
                    >
                      {isOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-10 text-[14.5px] leading-[1.6] text-[var(--muted-fg)]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Similar Products 4-Card Shelf */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="text-[24px] font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-[28px]">
              {t.relatedTitle}
            </h2>
            <button
              type="button"
              onClick={() => navigate('/catalog')}
              className="text-[14px] font-semibold text-[var(--brand-action)] hover:underline cursor-pointer"
            >
              {tCat.allCategories} →
            </button>
          </div>
          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Image Zoom Modal */}
      <ImageZoomModal
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        image={activeVisual.image}
        title={product.category === 'subscriptions' ? activePlan.name : product.name}
        subtitle={product.category === 'subscriptions' ? activePlan.subtitle : product.shortTagline}
        tint={activeVisual.tint}
      />
    </div>
  );
}
