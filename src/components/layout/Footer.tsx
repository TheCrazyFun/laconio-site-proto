import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  MessageSquare,
  Play,
  Send,
} from 'lucide-react';
import { LaconioLogo } from '@/components/ui/LaconioLogo';
import { useLocale, useRouter } from '@/context';
import { getTranslation } from '@/data/i18n';
import { SERVER_INFO } from '@/data/server';
import { useCopyToClipboard } from '@/hooks';

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export function Footer() {
  const { locale, currency, toggleCurrency } = useLocale();
  const { navigate } = useRouter();
  const { copied, copy } = useCopyToClipboard();
  const t = getTranslation(locale);

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: t.footer.colStore,
      links: [
        { label: t.nav.catalog, href: '/catalog' },
        { label: t.nav.subscriptions, href: '/catalog?category=subscriptions' },
        { label: t.nav.kits, href: '/catalog?category=kits' },
        { label: t.nav.building, href: '/catalog?category=building' },
        { label: t.nav.currency, href: '/catalog?category=currency' },
      ],
    },
    {
      title: t.footer.colServer,
      links: [
        { label: t.hero.secondaryCta, href: '/#how-to-start' },
        { label: t.home.systemsKicker, href: '/#systems' },
        { label: t.home.leaderboardTitle, href: '/#leaderboard' },
        { label: t.nav.rules, href: '/rules' },
        { label: t.nav.faq, href: '/faq' },
      ],
    },
    {
      title: t.footer.colCommunity,
      links: [
        { label: t.nav.mapLaconio, href: SERVER_INFO.mapUrl, external: true },
        { label: t.nav.mapMissaria, href: SERVER_INFO.missariaMapUrl, external: true },
        { label: t.nav.wiki, href: SERVER_INFO.wikiUrl, external: true },
        { label: t.nav.web3, href: SERVER_INFO.web3Url, external: true },
        { label: t.nav.discord, href: SERVER_INFO.discordUrl, external: true },
      ],
    },
    {
      title: t.footer.colLegal,
      links: [
        { label: t.nav.cart, href: '/cart' },
        { label: 'Monobank Jar', href: SERVER_INFO.monobankUrl, external: true },
        { label: t.nav.telegram, href: SERVER_INFO.telegramUrl, external: true },
        { label: t.nav.youtube, href: SERVER_INFO.youtubeUrl, external: true },
      ],
    },
  ];

  const socialButtons = [
    { label: 'Discord', href: SERVER_INFO.discordUrl, icon: MessageSquare },
    { label: 'Telegram', href: SERVER_INFO.telegramUrl, icon: Send },
    { label: 'YouTube', href: SERVER_INFO.youtubeUrl, icon: Play },
    { label: 'Wiki', href: SERVER_INFO.wikiUrl, icon: BookOpen },
  ];

  const paymentBadges = ['Monobank', 'Visa', 'Mastercard', 'Apple Pay'];

  const handleNav = (link: FooterLink) => {
    if (link.external || /^https?:\/\//i.test(link.href)) {
      window.open(link.href, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(link.href);
  };

  return (
    <footer className="relative overflow-hidden bg-[var(--footer-bg)] text-[#FFFEFA]">
      <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-8 lg:px-8 lg:pt-20">
        {/* Top Editorial Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-16">
          {/* Left Brand Column */}
          <div className="flex flex-col items-start">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex cursor-pointer items-center rounded-2xl bg-[#FFFEFA] px-4 py-2.5 text-[#171715] shadow-sm transition-transform hover:-translate-y-0.5"
              aria-label="Laconio — на главную"
            >
              <LaconioLogo size={26} showWordmark />
            </button>

            <p className="mt-4 max-w-[300px] text-[14px] leading-relaxed text-[#F2F0CF]/75">
              {t.footer.tagline}
            </p>

            {/* Quick Copy IP pill */}
            <button
              type="button"
              onClick={() =>
                void copy(SERVER_INFO.ip, {
                  toastTitle: t.nav.copyIpToast,
                  toastDescription: `Java ${SERVER_INFO.version}`,
                })
              }
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[12px] text-[#F2F0CF] transition-colors hover:border-[#FFA800]/60 hover:bg-white/10"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>{SERVER_INFO.ip}</span>
              <span className="text-white/40">·</span>
              <span className="text-white/70">{SERVER_INFO.version}</span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-white/50" />
              )}
            </button>

            {/* 4 Square-Rounded 44×44 Social Buttons */}
            <div className="mt-5 flex items-center gap-2.5">
              {socialButtons.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-[#F2F0CF] transition-all hover:-translate-y-0.5 hover:border-[#FFA800]/60 hover:bg-white/8 hover:text-white"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                );
              })}
            </div>

            {/* 2×2 Payment Badges */}
            <div className="mt-6 grid grid-cols-2 gap-2">
              {paymentBadges.map((method) => (
                <span
                  key={method}
                  className="inline-flex items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#F2F0CF]/80"
                >
                  {method}
                </span>
              ))}
            </div>

            <p className="mt-3 text-[12px] text-[#F2F0CF]/55">{t.footer.exchangeNote}</p>
          </div>

          {/* Right 4-Column Hairline-Topped Link Grid */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title} className="border-t border-white/15 pt-4">
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#FFFEFA]">
                  {col.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() => handleNav(link)}
                        className="group inline-flex cursor-pointer items-center gap-1 text-left text-[14px] text-[#F2F0CF]/75 transition-colors hover:text-[#F2F0CF]"
                      >
                        <span>{link.label}</span>
                        {link.external && (
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Signature Giant Hollow Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-12 -mb-4 flex select-none items-center justify-center overflow-hidden sm:mt-16 sm:-mb-6"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 68%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 68%, transparent 100%)',
          }}
        >
          <span
            className="text-center font-black uppercase leading-[0.86] tracking-[-0.06em]"
            style={{
              fontSize: 'clamp(4.5rem, 18.5vw, 17.5rem)',
              color: 'transparent',
              WebkitTextStroke: '1.5px rgba(242, 240, 207, 0.16)',
            }}
          >
            LACONIO
          </span>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-[12px] text-[#F2F0CF]/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-[#F2F0CF]/85">{SERVER_INFO.copyright}</span>
            <span className="text-white/25">·</span>
            <span className="font-mono">{SERVER_INFO.ip}</span>
            <span className="text-white/25">·</span>
            <span>
              {SERVER_INFO.platform} {SERVER_INFO.version}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>{t.footer.notAffiliated}</span>
            <button
              type="button"
              onClick={toggleCurrency}
              className="cursor-pointer rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#F2F0CF]/80 transition-colors hover:border-[#FFA800]/60 hover:text-white"
            >
              {currency === 'LAKOIN' ? 'Ł → ₴' : '₴ → Ł'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
