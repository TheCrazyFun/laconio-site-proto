import { useMemo, useState } from 'react';
import { ArrowRight, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import {
  BuyerForm,
  CheckoutStepper,
  isValidMinecraftNick,
  MonobankPaymentStep,
  OrderSuccessStep,
  ThermalReceipt,
  type BuyerFormState,
  type CheckoutStep,
  type OrderSnapshot,
} from '@/components/checkout';
import { PillButton, StatusPill } from '@/components/ui';
import { formatNumberWithSpaces, useCart, useLocale, useRouter, useToast } from '@/context';
import { getProductBySlug, toUah, type CatalogProduct } from '@/data/catalog';
import { getTranslation } from '@/data/i18n';

const QUICK_ADD_SLUGS = ['pro', 'kit-voin', 'lakoin-300'] as const;

function generateReceiptId(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const suffix = chars[Math.floor(Math.random() * chars.length)] ?? 'L';
  return `LCN-2026-${randomPart}${suffix}`;
}

export function CartPage() {
  const { locale, formatPrice } = useLocale();
  const { navigate } = useRouter();
  const { pushToast } = useToast();
  const {
    items,
    promo,
    subtotalLakoin,
    discountLakoin,
    totalLakoin,
    totalUah,
    addItem,
    clearCart,
  } = useCart();
  const t = getTranslation(locale);

  const [step, setStep] = useState<CheckoutStep>(1);
  const [touchedNickname, setTouchedNickname] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderSnapshot | null>(null);
  const [form, setForm] = useState<BuyerFormState>({
    nickname: '',
    contact: '',
    comment: '',
    consentAccepted: false,
  });

  const quickPicks = useMemo<CatalogProduct[]>(() => {
    return QUICK_ADD_SLUGS.map((slug) => getProductBySlug(slug)).filter(
      (p): p is CatalogProduct => Boolean(p),
    );
  }, []);

  const updateForm = (patch: Partial<BuyerFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const nickValid = isValidMinecraftNick(form.nickname);
  const canProceed = items.length > 0 && nickValid && form.consentAccepted;

  const disabledReason = !nickValid
    ? locale === 'en'
      ? 'Enter a valid Minecraft nickname (3–16 chars)'
      : locale === 'uk'
        ? 'Введіть коректний Minecraft нікнейм (3–16 символів)'
        : 'Введите корректный Minecraft никнейм (3–16 символов)'
    : !form.consentAccepted
      ? locale === 'en'
        ? 'Accept server rules to continue'
        : locale === 'uk'
          ? 'Підтвердіть згоду з правилами сервера'
          : 'Подтвердите согласие с правилами сервера'
      : undefined;

  const handleQuickAdd = (product: CatalogProduct) => {
    const plan =
      product.plans.find((p) => p.id === product.defaultPlanId) ?? product.plans[0];
    if (!plan) return;
    const term = plan.terms[0];
    if (!term) return;

    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.name,
      image: product.image,
      tint: product.tint,
      planId: plan.id,
      planLabel: plan.name,
      termId: term.id,
      termLabel: term.label,
      unitLakoin: term.lakoin,
      originalLakoin: term.originalLakoin,
      deliveryLabel: plan.deliveryLabel,
      quantity: 1,
    });

    pushToast({
      title: t.product.addedToast,
      description: `${product.name} · ${formatNumberWithSpaces(term.lakoin)} Ł`,
      tone: 'success',
    });
  };

  const handleProceedToPayment = () => {
    setTouchedNickname(true);
    if (!canProceed) return;
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStep = (target: CheckoutStep) => {
    if (target === 1 && step === 2) {
      setStep(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSimulateSuccess = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    const snapshot: OrderSnapshot = {
      receiptId: generateReceiptId(),
      nickname: form.nickname.trim(),
      contact: form.contact.trim(),
      comment: form.comment.trim(),
      items: items.map((item) => ({ ...item })),
      promoCode: promo?.code ?? null,
      discountPercent: promo?.discountPercent ?? 0,
      subtotalLakoin,
      discountLakoin,
      totalLakoin,
      totalUah,
      createdAt: `${hh}:${mm}`,
    };

    setCompletedOrder(snapshot);
    clearCart();
    setStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    pushToast({
      title: t.cart.successTitle,
      description: `${snapshot.receiptId} · ${snapshot.nickname}`,
      tone: 'success',
    });
  };

  const effectiveStep: CheckoutStep =
    step === 3 && completedOrder
      ? 3
      : step === 2 && items.length > 0
        ? 2
        : 1;

  return (
    <section className="mx-auto max-w-[1320px] px-4 pt-8 pb-20 sm:px-6 sm:pt-12 sm:pb-28 lg:px-8">
      {/* Top 3-Step Progress Wizard */}
      <CheckoutStepper currentStep={effectiveStep} onSelectStep={handleSelectStep} />

      {/* Step 3: Confirmed & /donate Delivery Receipt */}
      {effectiveStep === 3 && completedOrder && (
        <OrderSuccessStep order={completedOrder} />
      )}

      {/* Step 2: Interactive Monobank Payment View */}
      {effectiveStep === 2 && (
        <MonobankPaymentStep
          nickname={form.nickname}
          contact={form.contact}
          comment={form.comment}
          onBack={() => handleSelectStep(1)}
          onSimulateSuccess={handleSimulateSuccess}
        />
      )}

      {/* Step 1: Empty Cart State */}
      {effectiveStep === 1 && items.length === 0 && (
        <div className="mx-auto max-w-[920px]">
          <div className="rounded-[32px] border border-[var(--border)] bg-[var(--card)] px-6 py-12 text-center shadow-[var(--shadow-soft)] sm:px-10 sm:py-14">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/12 text-[var(--brand-orange)]">
              <ShoppingBag className="h-7 w-7" />
            </div>

            <p className="eyebrow-kicker mt-5 text-[var(--brand-orange)]">{t.cart.kicker}</p>
            <h1 className="mt-2 text-[32px] font-semibold leading-[1.04] tracking-[-0.045em] text-[var(--ink)] sm:text-[40px]">
              {t.cart.emptyTitle}
            </h1>
            <p className="mx-auto mt-3 max-w-[480px] text-[15px] leading-relaxed text-[var(--muted-fg)]">
              {t.cart.emptySubtitle}
            </p>

            <div className="mt-7 flex justify-center">
              <PillButton
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => navigate('/catalog')}
              >
                {t.cart.emptyCta}
              </PillButton>
            </div>
          </div>

          {/* Quick-Add Featured Picks for Instant Receipt Testing */}
          {quickPicks.length > 0 && (
            <div className="mt-10">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[var(--brand-orange)]" />
                  <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                    {locale === 'en'
                      ? 'Quick-add popular picks'
                      : locale === 'uk'
                        ? 'Швидке додавання популярних позицій'
                        : 'Быстрое добавление популярных позиций'}
                  </h2>
                </div>
                <span className="text-[12.5px] text-[var(--muted-fg)]">
                  {locale === 'en'
                    ? 'Add 1 item to preview the live thermal receipt'
                    : locale === 'uk'
                      ? 'Додайте товар, щоб перевірити термочек'
                      : 'Добавьте товар, чтобы протестировать термочек'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {quickPicks.map((product) => {
                  const uah = toUah(product.fromLakoin);
                  return (
                    <div
                      key={product.id}
                      className="group flex flex-col justify-between rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-4 transition-all duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-soft)]"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => navigate(`/product/${product.slug}`)}
                          className="ambient-tile-bg relative flex aspect-[16/10] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[18px] p-5"
                          style={{ ['--tile-tint' as string]: product.tint }}
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute top-2.5 left-2.5">
                            <StatusPill tone="orange" size="xs">
                              {product.deliveryLabel}
                            </StatusPill>
                          </div>
                        </button>

                        <h3 className="mt-3.5 text-[15.5px] font-semibold leading-snug text-[var(--ink)]">
                          {product.name}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--muted-fg)]">
                          {product.shortTagline}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
                        <div className="tabular-nums">
                          <div className="text-[16px] font-bold leading-tight text-[var(--ink)]">
                            {formatPrice(product.fromLakoin)}
                          </div>
                          <div className="font-mono text-[11px] text-[var(--muted-fg)]">
                            ≈ {formatNumberWithSpaces(uah)} ₴
                          </div>
                        </div>

                        <PillButton
                          variant="ink"
                          size="sm"
                          leftIcon={<Plus className="h-3.5 w-3.5" />}
                          onClick={() => handleQuickAdd(product)}
                        >
                          {locale === 'en' ? 'Add' : locale === 'uk' ? 'Додати' : 'В корзину'}
                        </PillButton>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Step 1: Active 2-Column Checkout Layout */}
      {effectiveStep === 1 && items.length > 0 && (
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
          <BuyerForm
            form={form}
            onChange={updateForm}
            touchedNickname={touchedNickname}
            onBlurNickname={() => setTouchedNickname(true)}
          />

          <ThermalReceipt
            nickname={form.nickname}
            canProceed={canProceed}
            disabledReason={disabledReason}
            onProceed={handleProceedToPayment}
          />
        </div>
      )}
    </section>
  );
}
export default CartPage;
