import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, ShoppingBag } from 'lucide-react';
import { PillButton } from '@/components/ui';
import { useLocale, useRouter } from '@/context';
import { useCopyToClipboard } from '@/hooks';
import { getTranslation } from '@/data/i18n';
import { SERVER_INFO } from '@/data/server';

export function FullBleedCta() {
  const { locale } = useLocale();
  const { navigate } = useRouter();
  const { copied, copy } = useCopyToClipboard();
  const t = getTranslation(locale);

  const handleCopyIp = () => {
    void copy(SERVER_INFO.ip, {
      toastTitle: t.nav.copyIpToast,
      toastDescription: `${SERVER_INFO.platform} ${SERVER_INFO.version}`,
    });
  };

  return (
    <section
      aria-label={t.home.ctaStripTitle}
      className="relative overflow-hidden bg-gradient-to-r from-[#FF7E00] via-[#F26E00] to-[#EA6200] py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* Subtle Decorative Voxel Dot Texture Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.85) 1.25px, transparent 1.25px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Soft Specular Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-white/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1376px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-[680px]">
            <h2 className="display-cta text-white">{t.home.ctaStripTitle}</h2>
            <p className="mt-4 max-w-[560px] text-[15.5px] sm:text-[17px] leading-[1.55] text-white/90">
              {t.home.ctaStripSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <PillButton
              variant="white"
              size="lg"
              onClick={() => navigate('/catalog')}
              leftIcon={<ShoppingBag className="h-4 w-4" />}
              rightIcon={<ArrowRight className="h-4 w-4" />}
              className="min-w-[200px]"
            >
              {t.home.ctaStripPrimary}
            </PillButton>

            <button
              type="button"
              onClick={handleCopyIp}
              className="wm-cta-lift inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-white/45 bg-white/14 px-6 font-mono text-[14.5px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/24 cursor-pointer"
            >
              <span>{copied ? t.hero.copiedLabel : SERVER_INFO.ip}</span>
              {copied ? (
                <Check className="h-4 w-4 shrink-0" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 opacity-85" />
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
