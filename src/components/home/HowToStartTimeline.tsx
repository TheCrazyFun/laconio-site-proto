import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useLocale, useRouter } from '@/context';
import { useCopyToClipboard } from '@/hooks';
import { getTranslation } from '@/data/i18n';
import { ONBOARDING_STEPS, SERVER_INFO } from '@/data/server';

export function HowToStartTimeline() {
  const { locale } = useLocale();
  const { navigate } = useRouter();
  const { copied, copy } = useCopyToClipboard();
  const t = getTranslation(locale);

  const faqLinkLabel =
    locale === 'uk'
      ? 'Правила та FAQ'
      : locale === 'en'
        ? 'Server Rules & FAQ'
        : 'Правила и FAQ';

  const handleCopyIp = () => {
    void copy(SERVER_INFO.ip, {
      toastTitle: t.nav.copyIpToast,
      toastDescription: `${SERVER_INFO.platform} ${SERVER_INFO.version}`,
    });
  };

  return (
    <section
      id="how-to-start"
      aria-label={t.home.stepsKicker}
      className="scroll-mt-28 bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1376px] px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[740px] text-center"
        >
          <p className="eyebrow-kicker text-[var(--brand-action)] dark:text-[var(--brand-amber)]">
            {t.home.stepsKicker}
          </p>
          <h2 className="display-h2 mt-3.5 text-[var(--ink)]">{t.home.stepsTitle}</h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[var(--muted-fg)]">
            {t.home.stepsSubtitle}
          </p>

          <button
            type="button"
            onClick={() => navigate('/faq')}
            className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--brand-action)] transition-colors hover:text-[var(--brand-orange)] dark:text-[var(--brand-amber)] cursor-pointer"
          >
            <span>{faqLinkLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        {/* Desktop Horizontal Stepper Track (01–04 pills over orange-stroked hollow nodes + 1px line) */}
        <div
          aria-hidden="true"
          className="relative mt-14 mb-7 hidden grid-cols-4 gap-5 lg:grid"
        >
          {/* 1px horizontal connector linking the 4 node centers */}
          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[49px] h-px bg-[var(--border-strong)]" />

          {ONBOARDING_STEPS.map((step) => (
            <div key={step.number} className="relative z-10 flex flex-col items-center gap-3">
              <span className="tabular-nums rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] text-[var(--ink)] shadow-[0_6px_16px_-10px_rgba(23,23,21,0.2)]">
                {step.number}
              </span>
              <span className="h-3.5 w-3.5 rounded-full border-[2.5px] border-[var(--brand-orange)] bg-[var(--bg-canvas)] shadow-[0_0_0_4px_var(--bg-canvas)]" />
            </div>
          ))}
        </div>

        {/* 4 Step Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
          {ONBOARDING_STEPS.map((step, index) => {
            const isIpStep = step.number === '01';
            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_12px_32px_-24px_rgba(23,23,21,0.2)] transition-colors hover:border-[var(--brand-orange)]/45"
              >
                <div>
                  {/* Mobile/Tablet step pill */}
                  <div className="mb-4 flex items-center justify-between lg:hidden">
                    <span className="tabular-nums rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-0.5 text-[12px] font-bold text-[var(--ink)]">
                      {step.number}
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-orange)]/12 text-[var(--brand-orange)]">
                      <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                    </span>
                  </div>

                  {/* Title Row */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[18px] font-semibold leading-[1.35] tracking-[-0.02em] text-[var(--ink)]">
                      {step.title}
                    </h3>
                    <span className="mt-0.5 hidden h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--brand-orange)]/12 text-[var(--brand-orange)] lg:flex">
                      <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                    </span>
                  </div>

                  <p className="mt-2 font-mono text-[12.5px] font-medium text-[var(--brand-action)] dark:text-[var(--brand-amber)]">
                    {step.description}
                  </p>

                  <p className="mt-3 text-[14px] leading-[1.55] text-[var(--muted-fg)]">
                    {step.detail}
                  </p>
                </div>

                {/* Step Interactive Footer */}
                <div className="mt-6 pt-4 border-t border-[var(--border)]/80">
                  {isIpStep ? (
                    <button
                      type="button"
                      onClick={handleCopyIp}
                      className={`wm-cta-lift inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                        copied
                          ? 'bg-[#019249] text-white'
                          : 'bg-[var(--muted)] text-[var(--ink)] hover:bg-[var(--brand-orange)] hover:text-white'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>{t.hero.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{step.actionLabel ?? SERVER_INFO.ip}</span>
                        </>
                      )}
                    </button>
                  ) : step.actionHref ? (
                    <a
                      href={step.actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wm-cta-lift inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-transparent px-4 py-2.5 text-[13px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--muted)]"
                    >
                      <span>{step.actionLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
