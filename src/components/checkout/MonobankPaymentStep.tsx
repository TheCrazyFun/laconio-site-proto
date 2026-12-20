import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  FlaskConical,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LaconioLogo, PillButton, StatusPill } from '@/components/ui';
import { formatNumberWithSpaces, useCart, useLocale } from '@/context';
import { getTranslation } from '@/data/i18n';
import { SERVER_INFO } from '@/data/server';
import { useCopyToClipboard } from '@/hooks';
import { MinecraftAvatarPreview } from './BuyerForm';

export interface MonobankPaymentStepProps {
  nickname: string;
  contact: string;
  comment: string;
  onBack: () => void;
  onSimulateSuccess: () => void;
}

export function MonobankPaymentStep({
  nickname,
  contact,
  comment,
  onBack,
  onSimulateSuccess,
}: MonobankPaymentStepProps) {
  const { locale } = useLocale();
  const { items, promo, subtotalLakoin, discountLakoin, totalLakoin, totalUah } = useCart();
  const t = getTranslation(locale);

  const nickCopy = useCopyToClipboard();
  const amountCopy = useCopyToClipboard();

  const trimmedNick = nickname.trim();

  const fourSteps =
    locale === 'en'
      ? [
          'Copy your exact Minecraft nickname and UAH amount from the boxes above.',
          'Open the official Laconio Monobank Jar and paste your nickname in the payment comment.',
          'Complete the transfer with any Ukrainian or international bank card / Apple Pay.',
          'Join play.laconio.me (Java 1.19.4) and type /donate — Lakoins arrive in ~1 minute.',
        ]
      : locale === 'uk'
        ? [
            'Скопіюйте точний ігровий нікнейм та суму в гривнях із блоків вище.',
            'Відкрийте офіційну банку Monobank і вставте ваш нік у коментар до переказу.',
            'Завершіть оплату карткою Monobank, Visa, Mastercard або через Apple Pay.',
            'Зайдіть на play.laconio.me (Java 1.19.4) та введіть /donate — лакоїни прийдуть за ~1 хв.',
          ]
        : [
            'Скопируйте ваш точный игровой никнейм и сумму в гривнах из блоков выше.',
            'Откройте официальную банку Monobank и вставьте ник в поле комментария к переводу.',
            'Завершите перевод с карты Monobank, Visa, Mastercard или через Apple Pay.',
            'Зайдите на play.laconio.me (Java 1.19.4) и введите /donate — лакоины придут за ~1 мин.',
          ];

  const simulateLabel =
    locale === 'en'
      ? 'Simulate successful payment (demo)'
      : locale === 'uk'
        ? 'Симулювати успішну оплату (демо)'
        : 'Симулировать успешную оплату (демо)';

  const commentFieldTitle =
    locale === 'en'
      ? 'Exact payment comment (Minecraft nickname)'
      : locale === 'uk'
        ? 'Точний коментар до переказу (ваш нік)'
        : 'Точный комментарий к переводу (ваш ник)';

  const amountFieldTitle =
    locale === 'en'
      ? 'Exact amount to transfer'
      : locale === 'uk'
        ? 'Точна сума до переказу'
        : 'Точная сумма к переводу';

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
      {/* Left: Payment Instructions & Controls */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-[13px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--muted)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.cart.backToCartBtn}</span>
          </button>

          <StatusPill tone="emerald" size="sm" dot pulse>
            Monobank Jar · 1 ₴ = 2 Ł
          </StatusPill>
        </div>

        <div>
          <p className="eyebrow-kicker text-[var(--brand-orange)]">
            {locale === 'en' ? 'STEP 2 · PAYMENT' : locale === 'uk' ? 'КРОК 2 · ОПЛАТА' : 'ШАГ 2 · ОПЛАТА'}
          </p>
          <h1 className="mt-2 text-[32px] font-semibold leading-[1.04] tracking-[-0.045em] text-[var(--ink)] sm:text-[38px]">
            {t.cart.paymentTitle}
          </h1>
          <p className="mt-2.5 max-w-[560px] text-[15px] leading-relaxed text-[var(--muted-fg)]">
            {t.cart.paymentSubtitle}
          </p>
        </div>

        {/* Copyable Transfer Details */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Copyable Nickname Comment */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--shadow-soft)]">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-fg)]">
              {commentFieldTitle}
            </span>
            <div className="mt-2.5 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <MinecraftAvatarPreview nickname={trimmedNick} size={36} />
                <span className="truncate font-mono text-[18px] font-bold text-[var(--ink)]">
                  {trimmedNick}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  nickCopy.copy(trimmedNick, {
                    toastTitle:
                      locale === 'en'
                        ? 'Nickname copied'
                        : locale === 'uk'
                          ? 'Нікнейм скопійовано'
                          : 'Никнейм скопирован',
                    toastDescription: trimmedNick,
                  })
                }
                className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition-all ${
                  nickCopy.copied
                    ? 'border-[var(--brand-emerald)] bg-emerald-500/12 text-[#006E37] dark:text-emerald-300'
                    : 'border-[var(--border)] bg-[var(--muted)] text-[var(--ink)] hover:border-[var(--border-strong)]'
                }`}
              >
                {nickCopy.copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {nickCopy.copied
                    ? locale === 'en'
                      ? 'Copied'
                      : locale === 'uk'
                        ? 'Є ✓'
                        : 'Есть ✓'
                    : locale === 'en'
                      ? 'Copy'
                      : locale === 'uk'
                        ? 'Копіювати'
                        : 'Копировать'}
                </span>
              </button>
            </div>
          </div>

          {/* Copyable UAH Amount */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--shadow-soft)]">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-fg)]">
              {amountFieldTitle}
            </span>
            <div className="mt-2.5 flex items-center justify-between gap-3">
              <div className="tabular-nums">
                <div className="font-mono text-[22px] font-bold leading-none text-[var(--brand-emerald)]">
                  {formatNumberWithSpaces(totalUah)} ₴
                </div>
                <div className="mt-1 font-mono text-[12px] font-medium text-[var(--muted-fg)]">
                  → {formatNumberWithSpaces(totalLakoin)} Ł
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  amountCopy.copy(String(totalUah), {
                    toastTitle:
                      locale === 'en'
                        ? 'Amount copied'
                        : locale === 'uk'
                          ? 'Суму скопійовано'
                          : 'Сумма скопирована',
                    toastDescription: `${formatNumberWithSpaces(totalUah)} ₴ (${formatNumberWithSpaces(totalLakoin)} Ł)`,
                  })
                }
                className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition-all ${
                  amountCopy.copied
                    ? 'border-[var(--brand-emerald)] bg-emerald-500/12 text-[#006E37] dark:text-emerald-300'
                    : 'border-[var(--border)] bg-[var(--muted)] text-[var(--ink)] hover:border-[var(--border-strong)]'
                }`}
              >
                {amountCopy.copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {amountCopy.copied
                    ? locale === 'en'
                      ? 'Copied'
                      : locale === 'uk'
                        ? 'Є ✓'
                        : 'Есть ✓'
                    : locale === 'en'
                      ? 'Copy'
                      : locale === 'uk'
                        ? 'Копіювати'
                        : 'Копировать'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 4-Step Redemption Reminder */}
        <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
          <h2 className="text-[15px] font-semibold text-[var(--ink)]">
            {locale === 'en'
              ? '4-step Monobank & /donate checklist'
              : locale === 'uk'
                ? 'Пам’ятка з оплати та видачі (4 кроки)'
                : 'Памятка по оплате и выдаче (4 шага)'}
          </h2>
          <ol className="mt-4 space-y-3">
            {fourSteps.map((stepText, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/12 font-mono text-[11px] font-bold text-[var(--brand-action)] dark:text-orange-300">
                  0{idx + 1}
                </span>
                <p className="text-[13.5px] leading-relaxed text-[var(--ink)]/90">{stepText}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Official Monobank Jar Action + Prototype Demo Button */}
        <div className="space-y-3">
          <PillButton
            as="a"
            href={SERVER_INFO.monobankUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
            fullWidth
            rightIcon={<ExternalLink className="h-4 w-4" />}
          >
            {t.cart.openMonobankBtn} ({formatNumberWithSpaces(totalUah)} ₴)
          </PillButton>

          <div className="rounded-[20px] border border-dashed border-[var(--brand-emerald)]/45 bg-emerald-500/[0.06] p-4 dark:bg-emerald-500/[0.09]">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#006E37] dark:text-emerald-300">
                <FlaskConical className="h-3.5 w-3.5" />
                {locale === 'en' ? 'Interactive Prototype Mode' : locale === 'uk' ? 'Режим прототипу' : 'Режим прототипа'}
              </span>
              <span className="text-[11px] text-[var(--muted-fg)]">
                {locale === 'en' ? 'No real charge' : locale === 'uk' ? 'Без реального списання' : 'Без списания'}
              </span>
            </div>

            <PillButton
              variant="emerald"
              size="lg"
              fullWidth
              leftIcon={<Sparkles className="h-4 w-4" />}
              onClick={onSimulateSuccess}
            >
              {simulateLabel}
            </PillButton>
          </div>
        </div>
      </div>

      {/* Right: Compact Read-Only Thermal Receipt Summary */}
      <div className="lg:sticky lg:top-[104px]">
        <div className="relative mx-auto w-[94%] sm:w-[90%]">
          <div className="checkout-receipt__edge checkout-receipt__edge--top" aria-hidden="true" />
          <div className="checkout-receipt__paper px-5 pt-4 pb-6 sm:px-6">
            <div className="flex flex-col items-center text-center">
              <LaconioLogo
                size={22}
                showWordmark
                wordmarkClassName="text-[15px] text-[#171715]"
              />
              <span className="mt-1 font-mono text-[10px] tracking-[0.15em] text-[#737373] uppercase">
                AWAITING MONOBANK TRANSFER
              </span>
            </div>

            <hr className="checkout-receipt__divider my-3.5" />

            <dl className="space-y-1 font-mono text-[11px] text-[#4B4A45]">
              <div className="flex justify-between gap-2">
                <dt className="text-[#7A776E]">PLAYER:</dt>
                <dd className="font-semibold text-[#006E37]">{trimmedNick}</dd>
              </div>
              {contact.trim() && (
                <div className="flex justify-between gap-2">
                  <dt className="text-[#7A776E]">CONTACT:</dt>
                  <dd className="truncate font-semibold text-[#171715]">{contact.trim()}</dd>
                </div>
              )}
              {comment.trim() && (
                <div className="flex justify-between gap-2">
                  <dt className="text-[#7A776E]">NOTE:</dt>
                  <dd className="truncate text-[#171715]">{comment.trim()}</dd>
                </div>
              )}
            </dl>

            <hr className="checkout-receipt__divider my-3.5" />

            <ul className="space-y-2.5 text-[13px]">
              {items.map((item) => (
                <li key={item.key} className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-[#171715]">
                      {item.title} ×{item.quantity}
                    </div>
                    <div className="text-[11px] text-[#737373]">
                      {item.planLabel} · {item.termLabel}
                    </div>
                  </div>
                  <span className="shrink-0 font-semibold tabular-nums text-[#171715]">
                    {formatNumberWithSpaces(item.unitLakoin * item.quantity)} Ł
                  </span>
                </li>
              ))}
            </ul>

            <hr className="checkout-receipt__divider my-3.5" />

            <div className="space-y-1 text-[12.5px]">
              <div className="flex justify-between text-[#5C5B55]">
                <span>{t.cart.receiptSubtotal}</span>
                <span className="tabular-nums">{formatNumberWithSpaces(subtotalLakoin)} Ł</span>
              </div>
              {promo && discountLakoin > 0 && (
                <div className="flex justify-between font-medium text-[#019249]">
                  <span>
                    {t.cart.receiptDiscount} ({promo.code})
                  </span>
                  <span className="tabular-nums">−{formatNumberWithSpaces(discountLakoin)} Ł</span>
                </div>
              )}
            </div>

            <hr className="checkout-receipt__divider my-3.5" />

            <div className="flex items-end justify-between">
              <span className="text-[14px] font-bold text-[#171715]">{t.cart.receiptTotal}</span>
              <div className="text-right tabular-nums">
                <div className="text-[22px] font-bold leading-none text-[#171715]">
                  {formatNumberWithSpaces(totalLakoin)} Ł
                </div>
                <div className="mt-1 font-mono text-[13px] font-bold text-[#019249]">
                  {formatNumberWithSpaces(totalUah)} ₴
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="checkout-receipt__slot -mt-3 px-4 pt-4 pb-3.5">
          <div className="checkout-receipt__slit w-full" aria-hidden="true" />
          <div className="mt-2.5 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="checkout-receipt__led inline-block" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.14em] text-neutral-400 uppercase">
                WAITING CONFIRMATION
              </span>
            </div>
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
