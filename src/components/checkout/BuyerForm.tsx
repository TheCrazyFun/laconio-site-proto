import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  MessageSquare,
  Send,
  Tag,
  User,
  X,
} from 'lucide-react';
import { useCart, useLocale, useRouter } from '@/context';
import { PROMO_CODES } from '@/data/catalog';
import { getTranslation } from '@/data/i18n';

export const MINECRAFT_NICK_REGEX = /^[a-zA-Z0-9_]{3,16}$/;

export interface BuyerFormState {
  nickname: string;
  contact: string;
  comment: string;
  consentAccepted: boolean;
}

export interface BuyerFormProps {
  form: BuyerFormState;
  onChange: (patch: Partial<BuyerFormState>) => void;
  touchedNickname: boolean;
  onBlurNickname: () => void;
}

export function isValidMinecraftNick(value: string): boolean {
  return MINECRAFT_NICK_REGEX.test(value.trim());
}

export function MinecraftAvatarPreview({
  nickname,
  size = 48,
}: {
  nickname: string;
  size?: number;
}) {
  const trimmed = nickname.trim();
  const valid = isValidMinecraftNick(trimmed);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [trimmed]);

  const initial = trimmed ? trimmed.slice(0, 2).toUpperCase() : 'MC';

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 overflow-hidden rounded-xl border transition-all duration-200 ${
        valid
          ? 'border-[var(--brand-emerald)]/45 bg-emerald-500/10 shadow-[0_6px_16px_-10px_rgba(1,146,73,0.5)]'
          : 'border-[var(--border)] bg-[var(--muted)]'
      }`}
    >
      {valid && !imgFailed ? (
        <img
          src={`https://mc-heads.net/avatar/${encodeURIComponent(trimmed)}/64`}
          alt={trimmed}
          width={size}
          height={size}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
          style={{ imageRendering: 'pixelated' }}
        />
      ) : (
        <div
          className={`flex h-full w-full items-center justify-center font-mono text-[13px] font-bold ${
            valid
              ? 'bg-gradient-to-br from-[#FF9900] to-[#FF7E00] text-white'
              : 'bg-gradient-to-br from-orange-500/15 to-emerald-500/15 text-[var(--ink)]/70'
          }`}
        >
          {trimmed ? initial : <User className="h-5 w-5 text-[var(--muted-fg)]" />}
        </div>
      )}
      {valid && (
        <span
          aria-hidden="true"
          className="absolute right-1 bottom-1 h-2.5 w-2.5 rounded-full border-2 border-[var(--card)] bg-[var(--brand-emerald)]"
        />
      )}
    </div>
  );
}

export function BuyerForm({
  form,
  onChange,
  touchedNickname,
  onBlurNickname,
}: BuyerFormProps) {
  const { locale } = useLocale();
  const { navigate } = useRouter();
  const { promo, promoCode, applyPromo, clearPromo } = useCart();
  const t = getTranslation(locale);

  const [promoInput, setPromoInput] = useState(promoCode ?? '');
  const [promoFeedback, setPromoFeedback] = useState<{
    tone: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (promoCode) {
      setPromoInput(promoCode);
    }
  }, [promoCode]);

  const trimmedNick = form.nickname.trim();
  const nickValid = isValidMinecraftNick(trimmedNick);
  const showNickError = (touchedNickname || trimmedNick.length > 0) && trimmedNick.length > 0 && !nickValid;
  const showNickRequiredError = touchedNickname && trimmedNick.length === 0;

  const handleApplyPromo = (codeOverride?: string) => {
    const raw = codeOverride ?? promoInput;
    const res = applyPromo(raw);
    if (res.valid) {
      setPromoInput(res.code);
      setPromoFeedback({
        tone: 'success',
        message:
          locale === 'en'
            ? `Promo ${res.code} applied (−${res.discountPercent}%)`
            : locale === 'uk'
              ? `Промокод ${res.code} застосовано (−${res.discountPercent}%)`
              : `Промокод ${res.code} применён (−${res.discountPercent}%)`,
      });
    } else {
      setPromoFeedback({
        tone: 'error',
        message:
          locale === 'en'
            ? t.cart.promoInvalid
            : locale === 'uk'
              ? t.cart.promoInvalid
              : res.message,
      });
    }
  };

  const handleClearPromo = () => {
    clearPromo();
    setPromoInput('');
    setPromoFeedback(null);
  };

  const nickValidationMessage = showNickRequiredError
    ? locale === 'en'
      ? 'Enter your Minecraft nickname to continue'
      : locale === 'uk'
        ? 'Введіть ваш Minecraft нікнейм для продовження'
        : 'Введите ваш Minecraft никнейм для продолжения'
    : showNickError
      ? locale === 'en'
        ? 'Use 3–16 Latin letters, digits, or underscore (_)'
        : locale === 'uk'
          ? 'Використовуйте 3–16 латинських літер, цифр або «_»'
          : 'Используйте 3–16 латинских букв, цифр или «_»'
      : null;

  const rulesLinkLabel =
    locale === 'en'
      ? 'Laconio server rules'
      : locale === 'uk'
        ? 'правилами сервера Laconio'
        : 'правилами сервера Laconio';

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="eyebrow-kicker text-[var(--brand-orange)]">{t.cart.kicker}</p>
        <h1 className="mt-2 text-[32px] font-semibold leading-[1.04] tracking-[-0.045em] text-[var(--ink)] sm:text-[38px]">
          {t.cart.step1}
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted-fg)]">
          {t.cart.buyerSection}
        </p>
      </div>

      {/* Minecraft Nickname Card */}
      <div className="space-y-5 rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--shadow-soft)] sm:p-6">
        <div>
          <label
            htmlFor="checkout-nickname"
            className="mb-2 flex items-center justify-between text-[13px] font-semibold text-[var(--ink)]"
          >
            <span>{t.cart.nicknameLabel}</span>
            {nickValid && (
              <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--brand-emerald)]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {locale === 'en' ? 'Valid nick' : locale === 'uk' ? 'Нік коректний' : 'Ник проверен'}
              </span>
            )}
          </label>

          <div className="flex items-center gap-3">
            <MinecraftAvatarPreview nickname={form.nickname} size={48} />

            <div className="relative flex-1">
              <input
                id="checkout-nickname"
                type="text"
                autoComplete="username"
                spellCheck={false}
                maxLength={16}
                value={form.nickname}
                onChange={(e) => onChange({ nickname: e.target.value })}
                onBlur={onBlurNickname}
                placeholder={t.cart.nicknamePlaceholder}
                aria-invalid={Boolean(nickValidationMessage)}
                className={`h-12 w-full rounded-xl border bg-[var(--bg-canvas)] px-4 font-mono text-[16px] text-[var(--ink)] placeholder:font-sans placeholder:text-[14px] placeholder:text-[var(--muted-fg)]/75 transition-colors focus:outline-none ${
                  nickValidationMessage
                    ? 'border-[var(--status-crimson)] focus:border-[var(--status-crimson)]'
                    : nickValid
                      ? 'border-[var(--brand-emerald)]/60 focus:border-[var(--brand-emerald)]'
                      : 'border-[var(--input-border)] focus:border-[var(--brand-emerald)]'
                }`}
              />
              {trimmedNick.length > 0 && (
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-mono text-[11px] tabular-nums text-[var(--muted-fg)]">
                  {trimmedNick.length}/16
                </span>
              )}
            </div>
          </div>

          {nickValidationMessage ? (
            <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--status-crimson)]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{nickValidationMessage}</span>
            </p>
          ) : (
            <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--muted-fg)]">
              {t.cart.nicknameHint}
            </p>
          )}
        </div>

        {/* Contact & Comment */}
        <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
          <div>
            <label
              htmlFor="checkout-contact"
              className="mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)]"
            >
              <Send className="h-3.5 w-3.5 text-[var(--muted-fg)]" />
              <span>{t.cart.contactLabel}</span>
            </label>
            <input
              id="checkout-contact"
              type="text"
              value={form.contact}
              onChange={(e) => onChange({ contact: e.target.value })}
              placeholder={t.cart.contactPlaceholder}
              className="h-11 w-full rounded-xl border border-[var(--input-border)] bg-[var(--bg-canvas)] px-3.5 text-[16px] text-[var(--ink)] placeholder:text-[14px] placeholder:text-[var(--muted-fg)]/75 transition-colors focus:border-[var(--brand-emerald)] focus:outline-none sm:text-[14px]"
            />
          </div>

          <div>
            <label
              htmlFor="checkout-comment"
              className="mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)]"
            >
              <MessageSquare className="h-3.5 w-3.5 text-[var(--muted-fg)]" />
              <span>{t.cart.commentLabel}</span>
            </label>
            <input
              id="checkout-comment"
              type="text"
              value={form.comment}
              onChange={(e) => onChange({ comment: e.target.value })}
              placeholder={t.cart.commentPlaceholder}
              className="h-11 w-full rounded-xl border border-[var(--input-border)] bg-[var(--bg-canvas)] px-3.5 text-[16px] text-[var(--ink)] placeholder:text-[14px] placeholder:text-[var(--muted-fg)]/75 transition-colors focus:border-[var(--brand-emerald)] focus:outline-none sm:text-[14px]"
            />
          </div>
        </div>
      </div>

      {/* Promo Code Inline Box */}
      <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--ink)]">
            <Tag className="h-4 w-4 text-[var(--brand-orange)]" />
            <span>
              {locale === 'en' ? 'Promo code' : locale === 'uk' ? 'Промокод' : 'Промокод'}
            </span>
          </span>
          {promo && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#006E37] dark:text-emerald-300">
              <Check className="h-3 w-3" />
              {promo.code} (−{promo.discountPercent}%)
            </span>
          )}
        </div>

        <div className="flex h-12 items-center rounded-xl border border-[var(--input-border)] bg-[var(--bg-canvas)] pr-2 pl-3.5 transition-colors focus-within:border-[var(--brand-emerald)]">
          <input
            type="text"
            value={promoInput}
            onChange={(e) => {
              setPromoInput(e.target.value.toUpperCase());
              if (promoFeedback) setPromoFeedback(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleApplyPromo();
              }
            }}
            placeholder={t.cart.promoPlaceholder}
            className="h-full min-w-0 flex-1 bg-transparent font-mono text-[15px] uppercase text-[var(--ink)] placeholder:font-sans placeholder:text-[13.5px] placeholder:normal-case placeholder:text-[var(--muted-fg)]/75 focus:outline-none"
          />

          {promo && promoInput.trim().toUpperCase() === promo.code ? (
            <button
              type="button"
              onClick={handleClearPromo}
              className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2.5 text-[12.5px] font-semibold text-[var(--muted-fg)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--ink)]"
            >
              <X className="h-3.5 w-3.5" />
              <span>{locale === 'en' ? 'Remove' : locale === 'uk' ? 'Прибрати' : 'Убрать'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleApplyPromo()}
              className="h-8 shrink-0 cursor-pointer rounded-lg px-3 text-[13px] font-semibold text-[var(--brand-action)] transition-colors hover:bg-orange-500/10"
            >
              {t.cart.promoApply}
            </button>
          )}
        </div>

        {promoFeedback && (
          <p
            className={`mt-2 text-[12.5px] font-medium ${
              promoFeedback.tone === 'success'
                ? 'text-[var(--brand-emerald)]'
                : 'text-[var(--status-crimson)]'
            }`}
          >
            {promoFeedback.message}
          </p>
        )}

        {/* Clickable Demo Promo Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[11.5px] text-[var(--muted-fg)]">
            {locale === 'en' ? 'Try:' : locale === 'uk' ? 'Спробуйте:' : 'Попробуйте:'}
          </span>
          {PROMO_CODES.map((item) => {
            const isActive = promo?.code === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => handleApplyPromo(item.code)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
                  isActive
                    ? 'border-[var(--brand-emerald)] bg-emerald-500/12 text-[#006E37] dark:text-emerald-300'
                    : 'border-[var(--border)] bg-[var(--muted)]/60 text-[var(--ink)] hover:border-[var(--brand-orange)]/60 hover:bg-orange-500/8'
                }`}
              >
                <span>{item.code}</span>
                <span className="text-[var(--muted-fg)]">(-{item.discountPercent}%)</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Consent Checkbox */}
      <label className="flex cursor-pointer items-start gap-3.5 rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-4 transition-colors hover:border-[var(--border-strong)]">
        <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            type="checkbox"
            checked={form.consentAccepted}
            onChange={(e) => onChange({ consentAccepted: e.target.checked })}
            className="peer sr-only"
          />
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all ${
              form.consentAccepted
                ? 'border-[var(--brand-emerald)] bg-[var(--brand-emerald)] text-white'
                : 'border-[var(--input-border)] bg-[var(--bg-canvas)]'
            }`}
          >
            {form.consentAccepted && <Check className="h-3.5 w-3.5 stroke-[3]" />}
          </span>
        </span>
        <span className="text-[13.5px] leading-relaxed text-[var(--ink)]/90">
          {locale === 'en' ? (
            <>
              I have read and agree to the{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigate('/rules');
                }}
                className="cursor-pointer font-semibold text-[var(--brand-emerald)] underline decoration-[var(--brand-emerald)]/60 underline-offset-4 hover:text-[var(--brand-emerald-dark)]"
              >
                {rulesLinkLabel}
              </button>{' '}
              and the automatic delivery process via <code className="font-mono text-[12px]">/donate</code>.
            </>
          ) : locale === 'uk' ? (
            <>
              Я ознайомлений із{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigate('/rules');
                }}
                className="cursor-pointer font-semibold text-[var(--brand-emerald)] underline decoration-[var(--brand-emerald)]/60 underline-offset-4 hover:text-[var(--brand-emerald-dark)]"
              >
                {rulesLinkLabel}
              </button>{' '}
              та порядком видачі через <code className="font-mono text-[12px]">/donate</code>.
            </>
          ) : (
            <>
              Я ознакомлен с{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigate('/rules');
                }}
                className="cursor-pointer font-semibold text-[var(--brand-emerald)] underline decoration-[var(--brand-emerald)]/60 underline-offset-4 hover:text-[var(--brand-emerald-dark)]"
              >
                {rulesLinkLabel}
              </button>{' '}
              и порядком выдачи через <code className="font-mono text-[12px]">/donate</code>.
            </>
          )}
        </span>
      </label>
    </div>
  );
}
