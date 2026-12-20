import { ArrowRight, Coins, Minus, Plus, ShieldCheck, Trash2, Zap } from 'lucide-react';
import { LaconioLogo } from '@/components/ui';
import { formatNumberWithSpaces, useCart, useLocale, useRouter } from '@/context';
import { getTranslation } from '@/data/i18n';
import { SERVER_INFO } from '@/data/server';

export interface ThermalReceiptProps {
  nickname: string;
  canProceed: boolean;
  disabledReason?: string;
  onProceed: () => void;
}

const PAYMENT_METHODS = ['Monobank', 'Visa', 'Mastercard', 'Apple Pay'];

export function ThermalReceipt({
  nickname,
  canProceed,
  disabledReason,
  onProceed,
}: ThermalReceiptProps) {
  const { locale, currency, setCurrency, formatPrice } = useLocale();
  const { navigate } = useRouter();
  const {
    items,
    promo,
    subtotalLakoin,
    discountLakoin,
    totalLakoin,
    totalUah,
    updateQuantity,
    removeItem,
  } = useCart();
  const t = getTranslation(locale);

  const displayNick = nickname.trim() || '—';

  const rateCallout =
    locale === 'en'
      ? '1 UAH = 2 Lakoins (Ł) · Delivery in ~1 min'
      : locale === 'uk'
        ? '1 гривня = 2 лакоїни (Ł) · Зарахування за ~1 хв'
        : '1 гривна = 2 лакоина (Ł) · Зачисление за ~1 мин';

  return (
    <div className="space-y-4 lg:sticky lg:top-[104px]">
      {/* Soft Amber/Orange-Tinted Helpful Info Card Above Receipt */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-orange-500/20 bg-orange-500/[0.07] px-4 py-3 dark:border-orange-400/20 dark:bg-orange-500/[0.11]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-orange)]/15 text-[var(--brand-action)] dark:text-orange-300">
            <Coins className="h-4 w-4" />
          </span>
          <p className="text-[12.5px] font-medium leading-snug text-[var(--ink)]">
            {rateCallout}
          </p>
        </div>

        {/* Quick Currency Toggle Ł / ₴ */}
        <div
          role="group"
          aria-label="Currency toggle"
          className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--card)] p-0.5"
        >
          <button
            type="button"
            onClick={() => setCurrency('LAKOIN')}
            className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11.5px] font-bold transition-all ${
              currency === 'LAKOIN'
                ? 'bg-[var(--ink)] text-[var(--bg-canvas)]'
                : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
            }`}
          >
            Ł
          </button>
          <button
            type="button"
            onClick={() => setCurrency('UAH')}
            className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11.5px] font-bold transition-all ${
              currency === 'UAH'
                ? 'bg-[var(--ink)] text-[var(--bg-canvas)]'
                : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
            }`}
          >
            ₴
          </button>
        </div>
      </div>

      {/* Signature Thermal Paper Receipt Emerging From Matte-Black Printer Slot */}
      <div className="relative">
        {/* Paper Container */}
        <div className="relative z-10 mx-auto w-[92%] sm:w-[90%]">
          <div className="checkout-receipt__edge checkout-receipt__edge--top" aria-hidden="true" />

          <div className="checkout-receipt__paper px-5 pt-4 pb-6 sm:px-6">
            {/* Brand Header */}
            <div className="flex flex-col items-center text-center">
              <LaconioLogo
                size={24}
                showWordmark
                wordmarkClassName="text-[16px] text-[#171715]"
              />
              <span className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[#737373] uppercase">
                {t.cart.receiptTitle}
              </span>
            </div>

            <hr className="checkout-receipt__divider my-3.5" />

            {/* Monospace Order Metadata */}
            <dl className="space-y-1 font-mono text-[11px] leading-relaxed text-[#4B4A45]">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#7A776E]">SERVER:</dt>
                <dd className="font-semibold text-[#171715]">{SERVER_INFO.ip}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#7A776E]">PLAYER:</dt>
                <dd
                  className={`truncate font-semibold ${
                    displayNick === '—' ? 'text-[#9A968B]' : 'text-[#006E37]'
                  }`}
                >
                  {displayNick}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#7A776E]">RATE:</dt>
                <dd className="font-semibold text-[#171715]">1 UAH = 2 Ł</dd>
              </div>
            </dl>

            <hr className="checkout-receipt__divider my-3.5" />

            {/* Itemized Cart Rows */}
            <ul className="space-y-3.5">
              {items.map((item) => {
                const lineLakoin = item.unitLakoin * item.quantity;
                return (
                  <li key={item.key} className="group flex items-start gap-2.5">
                    {/* Mini Item Thumbnail */}
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${item.slug}`)}
                      className="relative mt-0.5 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-[#171715]/10 p-1.5 transition-transform hover:scale-105"
                      style={{
                        background: `radial-gradient(circle at 50% 42%, ${item.tint}28 0%, #F5F5F2 100%)`,
                      }}
                      title={item.title}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </button>

                    {/* Details + Inline Quantity Stepper */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => navigate(`/product/${item.slug}`)}
                          className="cursor-pointer truncate text-left text-[13.5px] font-semibold leading-tight text-[#171715] hover:text-[#D95500]"
                        >
                          {item.title}
                        </button>
                        <div className="shrink-0 text-right tabular-nums">
                          <div className="text-[13.5px] font-bold leading-tight text-[#171715]">
                            {formatPrice(lineLakoin)}
                          </div>
                        </div>
                      </div>

                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#737373]">
                        <span>{item.planLabel}</span>
                        <span>·</span>
                        <span>{item.termLabel}</span>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-[#171715]/14 bg-[#F5F5F2] p-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#171715] transition-colors hover:bg-white"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[24px] text-center font-mono text-[12px] font-bold tabular-nums text-[#171715]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#171715] transition-colors hover:bg-white"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.title}`}
                          className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#737373] transition-colors hover:bg-red-500/10 hover:text-[#C4122C]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <hr className="checkout-receipt__divider my-4" />

            {/* Totals Breakdown */}
            <div className="space-y-1.5 text-[13px]">
              <div className="flex items-center justify-between text-[#5C5B55]">
                <span>{t.cart.receiptSubtotal}</span>
                <span className="font-medium tabular-nums">
                  {formatNumberWithSpaces(subtotalLakoin)} Ł
                </span>
              </div>

              {promo && discountLakoin > 0 && (
                <div className="flex items-center justify-between font-medium text-[#019249]">
                  <span className="inline-flex items-center gap-1.5">
                    <span>{t.cart.receiptDiscount}</span>
                    <span className="rounded bg-emerald-500/12 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                      {promo.code} −{promo.discountPercent}%
                    </span>
                  </span>
                  <span className="tabular-nums">
                    −{formatNumberWithSpaces(discountLakoin)} Ł
                  </span>
                </div>
              )}
            </div>

            <hr className="checkout-receipt__divider my-3.5" />

            {/* Bold Total Row displaying BOTH Ł and ₴ */}
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="text-[14px] font-bold text-[#171715]">{t.cart.receiptTotal}</div>
                <div className="font-mono text-[10.5px] text-[#737373]">
                  {t.cart.receiptUahRate}
                </div>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-[24px] font-bold leading-none tracking-[-0.03em] text-[#171715]">
                  {formatNumberWithSpaces(totalLakoin)} Ł
                </div>
                <div className="mt-1 font-mono text-[13px] font-bold text-[#019249]">
                  {formatNumberWithSpaces(totalUah)} ₴
                </div>
              </div>
            </div>

            {/* Subtle Receipt Footer Barcode Detail */}
            <div className="mt-4 flex items-center justify-between font-mono text-[9.5px] tracking-[0.12em] text-[#9A968B] uppercase">
              <span>MONOBANK AUTO</span>
              <span>/DONATE · 1.19.4</span>
            </div>
          </div>
        </div>

        {/* Matte-Black Thermal Printer Bezel + Slit + Glowing Emerald LED */}
        <div className="checkout-receipt__slot -mt-3 px-4 pt-4 pb-3.5">
          <div className="checkout-receipt__slit w-full" aria-hidden="true" />
          <div className="mt-2.5 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="checkout-receipt__led inline-block" aria-hidden="true" />
              <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-neutral-400 uppercase">
                LACONIO POS · READY
              </span>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400/90">
              <Zap className="h-3 w-3" />
              AUTO
            </span>
          </div>
        </div>
      </div>

      {/* Checkout Action Button + Trust Footer */}
      <div className="space-y-3 pt-1">
        <button
          type="button"
          onClick={onProceed}
          disabled={!canProceed}
          className={`wm-cta-lift flex h-14 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-all ${
            canProceed
              ? 'cursor-pointer bg-[var(--brand-action)] text-white shadow-[0_14px_28px_-14px_rgba(217,85,0,0.75)] hover:bg-[var(--brand-action-hover)]'
              : 'cursor-not-allowed bg-orange-500/20 text-[#9A5A32] dark:bg-orange-400/15 dark:text-orange-200/55'
          }`}
        >
          <span>
            {locale === 'en'
              ? 'Proceed to payment'
              : locale === 'uk'
                ? 'Перейти до оплати'
                : 'Перейти к оплате'}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>

        {!canProceed && disabledReason && (
          <p className="text-center text-[12px] text-[var(--muted-fg)]">{disabledReason}</p>
        )}

        <div className="flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-[var(--brand-emerald)]">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>
            {locale === 'en'
              ? 'Protected payment · Monobank'
              : locale === 'uk'
                ? 'Захищений платіж · Monobank'
                : 'Защищённый платёж · Monobank'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {PAYMENT_METHODS.map((method) => (
            <span
              key={method}
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-semibold text-[var(--muted-fg)]"
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
