import {
  Check,
  CheckCircle2,
  Copy,
  Home,
  Server,
  ShoppingBag,
  Terminal,
} from 'lucide-react';
import { LaconioLogo, PillButton, StatusPill } from '@/components/ui';
import { formatNumberWithSpaces, useLocale, useRouter } from '@/context';
import { getTranslation } from '@/data/i18n';
import { SERVER_INFO } from '@/data/server';
import { useCopyToClipboard } from '@/hooks';
import type { CartItem } from '@/types';
import { MinecraftAvatarPreview } from './BuyerForm';

export interface OrderSnapshot {
  receiptId: string;
  nickname: string;
  contact: string;
  comment: string;
  items: CartItem[];
  promoCode: string | null;
  discountPercent: number;
  subtotalLakoin: number;
  discountLakoin: number;
  totalLakoin: number;
  totalUah: number;
  createdAt: string;
}

export interface OrderSuccessStepProps {
  order: OrderSnapshot;
}

export function OrderSuccessStep({ order }: OrderSuccessStepProps) {
  const { locale } = useLocale();
  const { navigate } = useRouter();
  const t = getTranslation(locale);

  const cmdCopy = useCopyToClipboard();
  const ipCopy = useCopyToClipboard();

  return (
    <div className="mx-auto max-w-[920px]">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
        {/* Left: Celebratory Status & Copyable In-Game Delivery Commands */}
        <div className="space-y-6">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/14 text-[var(--brand-emerald)] ring-8 ring-emerald-500/[0.06]">
            <CheckCircle2 className="h-9 w-9 stroke-[2.25]" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill tone="emerald" size="sm" dot>
                {locale === 'en' ? 'Payment Confirmed' : locale === 'uk' ? 'Оплату підтверджено' : 'Оплата подтверждена'}
              </StatusPill>
              <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 font-mono text-[12px] font-bold text-[var(--ink)]">
                {order.receiptId}
              </span>
            </div>

            <h1 className="mt-4 text-[34px] font-semibold leading-[1.03] tracking-[-0.045em] text-[var(--ink)] sm:text-[42px]">
              {t.cart.successTitle}
            </h1>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-[var(--muted-fg)]">
              {t.cart.successSubtitle}
            </p>
          </div>

          {/* Copyable In-Game Command & Server IP */}
          <div className="space-y-3 rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--shadow-soft)]">
            <p className="text-[13.5px] font-medium leading-relaxed text-[var(--ink)]">
              {t.cart.successCommandNote}
            </p>

            {/* /donate Command Box */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-orange-500/25 bg-orange-500/[0.07] px-4 py-3 dark:bg-orange-500/[0.11]">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 shrink-0 text-[var(--brand-action)] dark:text-orange-300" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-fg)]">
                    {locale === 'en' ? 'In-game command' : locale === 'uk' ? 'Команда в грі' : 'Команда в игре'}
                  </div>
                  <code className="font-mono text-[17px] font-bold text-[var(--ink)]">
                    {SERVER_INFO.donateCommand}
                  </code>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  cmdCopy.copy(SERVER_INFO.donateCommand, {
                    toastTitle:
                      locale === 'en'
                        ? 'Command copied'
                        : locale === 'uk'
                          ? 'Команду скопійовано'
                          : 'Команда скопирована',
                    toastDescription: SERVER_INFO.donateCommand,
                  })
                }
                className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[12px] font-semibold transition-all ${
                  cmdCopy.copied
                    ? 'border-[var(--brand-emerald)] bg-emerald-500/15 text-[#006E37] dark:text-emerald-300'
                    : 'border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--border-strong)]'
                }`}
              >
                {cmdCopy.copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {cmdCopy.copied
                    ? locale === 'en'
                      ? 'Copied ✓'
                      : locale === 'uk'
                        ? 'Скопійовано ✓'
                        : 'Скопировано ✓'
                    : locale === 'en'
                      ? 'Copy'
                      : locale === 'uk'
                        ? 'Копіювати'
                        : 'Копировать'}
                </span>
              </button>
            </div>

            {/* Server IP Box */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--muted)]/70 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Server className="h-4 w-4 shrink-0 text-[var(--brand-emerald)]" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-fg)]">
                    {locale === 'en'
                      ? 'Server IP · Java 1.19.4'
                      : locale === 'uk'
                        ? 'IP сервера · Java 1.19.4'
                        : 'IP сервера · Java 1.19.4'}
                  </div>
                  <code className="font-mono text-[16px] font-bold text-[var(--ink)]">
                    {SERVER_INFO.ip}
                  </code>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  ipCopy.copy(SERVER_INFO.ip, {
                    toastTitle: t.nav.copyIpToast,
                    toastDescription: `${SERVER_INFO.ip} · Java ${SERVER_INFO.version}`,
                  })
                }
                className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[12px] font-semibold transition-all ${
                  ipCopy.copied
                    ? 'border-[var(--brand-emerald)] bg-emerald-500/15 text-[#006E37] dark:text-emerald-300'
                    : 'border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--border-strong)]'
                }`}
              >
                {ipCopy.copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {ipCopy.copied
                    ? locale === 'en'
                      ? 'Copied ✓'
                      : locale === 'uk'
                        ? 'Скопійовано ✓'
                        : 'Скопировано ✓'
                    : locale === 'en'
                      ? 'Copy IP'
                      : locale === 'uk'
                        ? 'Копіювати IP'
                        : 'Копировать IP'}
                </span>
              </button>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <PillButton
              variant="primary"
              size="lg"
              leftIcon={<ShoppingBag className="h-4 w-4" />}
              onClick={() => navigate('/catalog')}
            >
              {t.cart.successCatalogBtn}
            </PillButton>
            <PillButton
              variant="outline"
              size="lg"
              leftIcon={<Home className="h-4 w-4" />}
              onClick={() => navigate('/')}
            >
              {t.cart.successHomeBtn}
            </PillButton>
          </div>
        </div>

        {/* Right: Printed Delivery Receipt Snapshot */}
        <div>
          <div className="relative mx-auto w-[94%] sm:w-[92%]">
            <div className="checkout-receipt__edge checkout-receipt__edge--top" aria-hidden="true" />
            <div className="checkout-receipt__paper px-5 pt-4 pb-6 sm:px-6">
              <div className="flex flex-col items-center text-center">
                <LaconioLogo
                  size={24}
                  showWordmark
                  wordmarkClassName="text-[16px] text-[#171715]"
                />
                <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-500/14 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#006E37] uppercase">
                  <Check className="h-3 w-3 stroke-[3]" />
                  PAID · {order.receiptId}
                </span>
              </div>

              <hr className="checkout-receipt__divider my-3.5" />

              <div className="flex items-center gap-3">
                <MinecraftAvatarPreview nickname={order.nickname} size={40} />
                <div className="min-w-0 flex-1 font-mono text-[11px]">
                  <div className="text-[#7A776E]">RECIPIENT PLAYER</div>
                  <div className="truncate text-[14px] font-bold text-[#171715]">
                    {order.nickname}
                  </div>
                </div>
                <div className="text-right font-mono text-[10.5px] text-[#7A776E]">
                  <div>{order.createdAt}</div>
                  <div className="text-[#006E37]">/donate READY</div>
                </div>
              </div>

              <hr className="checkout-receipt__divider my-3.5" />

              <ul className="space-y-2.5 text-[13px]">
                {order.items.map((item) => (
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
                  <span className="tabular-nums">
                    {formatNumberWithSpaces(order.subtotalLakoin)} Ł
                  </span>
                </div>
                {order.promoCode && order.discountLakoin > 0 && (
                  <div className="flex justify-between font-medium text-[#019249]">
                    <span>
                      {t.cart.receiptDiscount} ({order.promoCode} −{order.discountPercent}%)
                    </span>
                    <span className="tabular-nums">
                      −{formatNumberWithSpaces(order.discountLakoin)} Ł
                    </span>
                  </div>
                )}
              </div>

              <hr className="checkout-receipt__divider my-3.5" />

              <div className="flex items-end justify-between">
                <span className="text-[14px] font-bold text-[#171715]">
                  {locale === 'en' ? 'Total paid' : locale === 'uk' ? 'Сплачено' : 'Оплачено'}
                </span>
                <div className="text-right tabular-nums">
                  <div className="text-[22px] font-bold leading-none text-[#171715]">
                    {formatNumberWithSpaces(order.totalLakoin)} Ł
                  </div>
                  <div className="mt-1 font-mono text-[13px] font-bold text-[#019249]">
                    {formatNumberWithSpaces(order.totalUah)} ₴
                  </div>
                </div>
              </div>
            </div>
            <div className="checkout-receipt__edge" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
