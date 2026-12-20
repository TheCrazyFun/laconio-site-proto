import { Check } from 'lucide-react';
import { useLocale } from '@/context';
import { getTranslation } from '@/data/i18n';

export type CheckoutStep = 1 | 2 | 3;

export interface CheckoutStepperProps {
  currentStep: CheckoutStep;
  onSelectStep?: (step: CheckoutStep) => void;
}

export function CheckoutStepper({ currentStep, onSelectStep }: CheckoutStepperProps) {
  const { locale } = useLocale();
  const t = getTranslation(locale);

  const steps: { id: CheckoutStep; label: string; sublabel: string }[] = [
    {
      id: 1,
      label: t.cart.step1,
      sublabel: locale === 'en' ? 'Items & nick' : locale === 'uk' ? 'Товари та нік' : 'Товары и ник',
    },
    {
      id: 2,
      label: t.cart.step2,
      sublabel: 'Monobank Jar',
    },
    {
      id: 3,
      label: t.cart.step3,
      sublabel: '/donate',
    },
  ];

  return (
    <nav aria-label="Checkout progress" className="mx-auto mb-10 max-w-[540px] sm:mb-12">
      <ol className="flex items-start justify-between">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;
          const canGoBack = currentStep === 2 && step.id === 1 && Boolean(onSelectStep);

          const nodeClasses = isActive || isCompleted
            ? 'bg-[var(--brand-emerald)] text-white border-[var(--brand-emerald)] shadow-[0_8px_20px_-8px_rgba(1,146,73,0.75)]'
            : 'bg-[var(--card)] text-[var(--muted-fg)] border-[var(--border)]';

          const content = (
            <div className="flex flex-col items-center gap-2 text-center">
              <span
                className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 text-[14px] font-bold tabular-nums transition-all duration-200 ${nodeClasses} ${
                  isActive ? 'ring-4 ring-[var(--brand-emerald)]/18' : ''
                } ${canGoBack ? 'group-hover:scale-105' : ''}`}
              >
                {isCompleted ? <Check className="h-4 w-4 stroke-[2.75]" /> : step.id}
              </span>
              <span className="flex flex-col items-center leading-tight">
                <span
                  className={`text-[13px] font-semibold tracking-[-0.01em] transition-colors ${
                    isActive || isCompleted
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--muted-fg)]'
                  } ${canGoBack ? 'group-hover:text-[var(--brand-emerald)]' : ''}`}
                >
                  {step.label}
                </span>
                <span className="mt-0.5 hidden font-mono text-[10px] text-[var(--muted-fg)] sm:inline">
                  {step.sublabel}
                </span>
              </span>
            </div>
          );

          return (
            <li
              key={step.id}
              className={`flex items-start ${index < steps.length - 1 ? 'flex-1' : 'shrink-0'}`}
            >
              {canGoBack ? (
                <button
                  type="button"
                  onClick={() => onSelectStep?.(1)}
                  className="group shrink-0 cursor-pointer rounded-xl px-1 focus-visible:outline-2 focus-visible:outline-[var(--brand-emerald)]"
                  title={t.cart.backToCartBtn}
                >
                  {content}
                </button>
              ) : (
                <div className="shrink-0 px-1" aria-current={isActive ? 'step' : undefined}>
                  {content}
                </div>
              )}

              {index < steps.length - 1 && (
                <div className="mt-5 flex-1 px-2 sm:px-3" aria-hidden="true">
                  <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[var(--border)]">
                    <div
                      className="h-full rounded-full bg-[var(--brand-emerald)] transition-all duration-300"
                      style={{ width: currentStep > step.id ? '100%' : '0%' }}
                    />
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
