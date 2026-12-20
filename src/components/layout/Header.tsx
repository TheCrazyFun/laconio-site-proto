import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Coins,
  Compass,
  Copy,
  Crown,
  ExternalLink,
  Globe,
  Hammer,
  HelpCircle,
  Map,
  Menu,
  MessageSquare,
  Moon,
  Play,
  Scale,
  Search,
  Send,
  Shield,
  ShoppingBag,
  Sparkles,
  Sun,
  Swords,
  Trophy,
  X,
} from 'lucide-react';
import { LaconioLogo } from '@/components/ui/LaconioLogo';
import {
  CURRENCY_OPTIONS,
  LOCALE_OPTIONS,
  useCart,
  useLocale,
  useRouter,
  useTheme,
} from '@/context';
import { CATALOG_PRODUCTS } from '@/data/catalog';
import { getTranslation } from '@/data/i18n';
import { FAQ_ITEMS } from '@/data/rulesAndFaq';
import { SERVER_INFO } from '@/data/server';
import { useCopyToClipboard, useServerStatus } from '@/hooks';

type DropdownKey = 'store' | 'server' | 'community' | null;

interface NavMenuItem {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  external?: boolean;
  icon: typeof Crown;
  tint: string;
}

export function Header() {
  const { locale, currency, setLocale, setCurrency, formatPrice } = useLocale();
  const { isDark, toggleTheme } = useTheme();
  const { itemCount, pulseKey } = useCart();
  const { route, navigate, isActive } = useRouter();
  const status = useServerStatus();
  const { copied, copy } = useCopyToClipboard();
  const t = getTranslation(locale);

  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleCloseMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setSearchFocused(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setSearchFocused(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      clearCloseTimer();
    };
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setSearchFocused(false);
    setMobileOpen(false);
  }, [route.fullPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const menus = useMemo<Record<Exclude<DropdownKey, null>, { kicker: string; items: NavMenuItem[] }>>(
    () => ({
      store: {
        kicker: `LACONIO · ${t.nav.store.toUpperCase()}`,
        items: [
          {
            id: 'all',
            label: t.nav.catalog,
            subtitle: '32 товара · мгновенная выдача /donate',
            href: '/catalog',
            icon: ShoppingBag,
            tint: '#FF7E00',
          },
          {
            id: 'subs',
            label: t.nav.subscriptions,
            subtitle: 'Привилегии, /tfly, цвет на карте',
            href: '/catalog?category=subscriptions',
            icon: Crown,
            tint: '#FFA800',
          },
          {
            id: 'kits',
            label: t.nav.kits,
            subtitle: 'Воин, Инженер, Чародей и ещё 7 наборов',
            href: '/catalog?category=kits',
            icon: Swords,
            tint: '#DC2626',
          },
          {
            id: 'building',
            label: t.nav.building,
            subtitle: '15 архитектурных сетов с инструментами',
            href: '/catalog?category=building',
            icon: Hammer,
            tint: '#019249',
          },
          {
            id: 'currency',
            label: t.nav.currency,
            subtitle: 'Курс 1 ₴ = 2 Ł · Monobank за 1 мин',
            href: '/catalog?category=currency',
            icon: Coins,
            tint: '#D48A10',
          },
        ],
      },
      server: {
        kicker: `LACONIO · ${t.nav.server.toUpperCase()}`,
        items: [
          {
            id: 'start',
            label: t.hero.secondaryCta,
            subtitle: 'play.laconio.me · Java 1.19.4',
            href: '/#how-to-start',
            icon: Compass,
            tint: '#019249',
          },
          {
            id: 'systems',
            label: t.home.systemsKicker,
            subtitle: 'Заводы, артиллерия, осады, флот',
            href: '/#systems',
            icon: Sparkles,
            tint: '#FF7E00',
          },
          {
            id: 'leaderboard',
            label: t.home.leaderboardTitle,
            subtitle: 'Топ-5 индустриальных городов',
            href: '/#leaderboard',
            icon: Trophy,
            tint: '#FFA800',
          },
          {
            id: 'rules',
            label: t.nav.rules,
            subtitle: 'Официальный свод правил 1.1–10',
            href: '/rules',
            icon: Scale,
            tint: '#7C3AED',
          },
          {
            id: 'faq',
            label: t.nav.faq,
            subtitle: 'Ответы по оплате, командам и игре',
            href: '/faq',
            icon: HelpCircle,
            tint: '#2C82C9',
          },
          {
            id: 'wiki',
            label: t.nav.wiki,
            subtitle: 'wiki.laconio.me — гайды по плагинам',
            href: SERVER_INFO.wikiUrl,
            external: true,
            icon: BookOpen,
            tint: '#FF9900',
          },
        ],
      },
      community: {
        kicker: `LACONIO · ${t.nav.community.toUpperCase()}`,
        items: [
          {
            id: 'map-laconio',
            label: t.nav.mapLaconio,
            subtitle: 'map.laconio.me — онлайн-карта мира',
            href: SERVER_INFO.mapUrl,
            external: true,
            icon: Map,
            tint: '#FF7E00',
          },
          {
            id: 'map-missaria',
            label: t.nav.mapMissaria,
            subtitle: 'missaria.laconio.me — 18 видов техники',
            href: SERVER_INFO.missariaMapUrl,
            external: true,
            icon: Globe,
            tint: '#2C82C9',
          },
          {
            id: 'discord',
            label: t.nav.discord,
            subtitle: 'Дипломатия, союзы, ивенты с призами',
            href: SERVER_INFO.discordUrl,
            external: true,
            icon: MessageSquare,
            tint: '#5865F2',
          },
          {
            id: 'telegram',
            label: t.nav.telegram,
            subtitle: 't.me/laconio — новости и анонсы',
            href: SERVER_INFO.telegramUrl,
            external: true,
            icon: Send,
            tint: '#26A5E4',
          },
          {
            id: 'youtube',
            label: t.nav.youtube,
            subtitle: 'Трейлеры сезонов и хроники войн',
            href: SERVER_INFO.youtubeUrl,
            external: true,
            icon: Play,
            tint: '#DC2626',
          },
          {
            id: 'web3',
            label: t.nav.web3,
            subtitle: 'web3.laconio.me — флаги и WebApp',
            href: SERVER_INFO.web3Url,
            external: true,
            icon: Shield,
            tint: '#019249',
          },
        ],
      },
    }),
    [t],
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { products: [], faqs: [] };

    const products = CATALOG_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortTagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q)),
    ).slice(0, 5);

    const faqs = FAQ_ITEMS.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q),
    ).slice(0, 3);

    return { products, faqs };
  }, [searchQuery]);

  const showSearchDropdown =
    searchFocused &&
    searchQuery.trim().length > 0 &&
    (searchResults.products.length > 0 || searchResults.faqs.length > 0);

  const handleLinkClick = (href: string, external?: boolean) => {
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchFocused(false);
    if (external || /^https?:\/\//i.test(href)) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(href);
  };

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchFocused(false);
    setMobileOpen(false);
    if (trimmed) {
      navigate(`/catalog?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/catalog');
    }
  };

  const handleCopyIp = () => {
    void copy(SERVER_INFO.ip, {
      toastTitle: t.nav.copyIpToast,
      toastDescription: `Java ${SERVER_INFO.version} · ${
        status.isLive ? `${status.online}/${status.max}` : SERVER_INFO.ip
      }`,
    });
  };

  const dropdownTriggers: { key: Exclude<DropdownKey, null>; label: string; active: boolean }[] = [
    {
      key: 'store',
      label: t.nav.store,
      active: isActive('/catalog') || isActive('/product'),
    },
    {
      key: 'server',
      label: t.nav.server,
      active: isActive('/rules') || isActive('/faq'),
    },
    {
      key: 'community',
      label: t.nav.community,
      active: false,
    },
  ];

  const renderSearchDropdown = () => (
    <div className="wm-menu-enter wm-nav-glass absolute top-[calc(100%+10px)] right-0 left-0 z-50 overflow-hidden rounded-[24px] p-2.5 shadow-[var(--shadow-popover)]">
      {searchResults.products.length > 0 && (
        <div>
          <div className="eyebrow-kicker px-2.5 py-1.5 text-[var(--muted-fg)]">
            {t.nav.store}
          </div>
          <div className="flex flex-col gap-0.5">
            {searchResults.products.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleLinkClick(`/product/${product.slug}`);
                }}
                className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-2.5 py-2 text-left transition-colors hover:bg-[var(--muted)]"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl p-1.5"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${product.tint} 18%, var(--muted))`,
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-semibold text-[var(--ink)]">
                    {product.name}
                  </span>
                  <span className="block truncate text-[12px] text-[var(--muted-fg)]">
                    {product.shortTagline}
                  </span>
                </span>
                <span className="tabular-nums shrink-0 text-[13px] font-semibold text-[var(--brand-action)]">
                  {formatPrice(product.fromLakoin)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {searchResults.faqs.length > 0 && (
        <div className={searchResults.products.length > 0 ? 'mt-2 border-t border-[var(--border)] pt-2' : ''}>
          <div className="eyebrow-kicker px-2.5 py-1.5 text-[var(--muted-fg)]">FAQ</div>
          <div className="flex flex-col gap-0.5">
            {searchResults.faqs.map((faq) => (
              <button
                key={faq.id}
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleLinkClick('/faq');
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-2xl px-2.5 py-2 text-left transition-colors hover:bg-[var(--muted)]"
              >
                <HelpCircle className="h-4 w-4 shrink-0 text-[var(--brand-emerald)]" />
                <span className="truncate text-[13px] font-medium text-[var(--ink)]">
                  {faq.question}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => handleLinkClick(`/catalog?q=${encodeURIComponent(searchQuery.trim())}`)}
        className="mt-2 flex w-full cursor-pointer items-center justify-between rounded-2xl bg-[var(--muted)] px-3 py-2 text-[12px] font-semibold text-[var(--ink)] transition-colors hover:opacity-85"
      >
        <span>
          {t.nav.catalog}: «{searchQuery.trim()}»
        </span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );

  return (
    <>
      <header ref={headerRef} className="pointer-events-none sticky top-0 z-40 w-full">
        {/* Desktop Floating-Island Bar (>= 1280px) */}
        <nav
          aria-label="Основная навигация"
          className="mx-auto hidden max-w-[1440px] items-center gap-3 px-6 py-4 lg:px-8 xl:flex"
        >
          {/* 1. Brand Glass Pill */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className="wm-nav-glass wm-nav-glass--brand pointer-events-auto inline-flex h-14 shrink-0 cursor-pointer items-center rounded-[20px] px-4.5"
            aria-label="Laconio — на главную"
          >
            <LaconioLogo size={26} showWordmark />
          </button>

          {/* 2. Three Independent Mega-Dropdown Pills */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            {dropdownTriggers.map((trigger) => {
              const isOpen = openMenu === trigger.key;
              const menuData = menus[trigger.key];

              return (
                <div
                  key={trigger.key}
                  className="relative"
                  onMouseEnter={() => {
                    clearCloseTimer();
                    setOpenMenu(trigger.key);
                  }}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenMenu((prev) => (prev === trigger.key ? null : trigger.key))}
                    className={`wm-nav-glass inline-flex h-14 cursor-pointer items-center gap-1.5 rounded-[20px] px-4.5 text-[14px] font-semibold tracking-[-0.025em] whitespace-nowrap ${
                      trigger.active || isOpen
                        ? 'text-[var(--brand-action)]'
                        : 'text-[var(--ink)]'
                    }`}
                  >
                    <span>{trigger.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[var(--muted-fg)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--brand-action)]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      onMouseEnter={clearCloseTimer}
                      onMouseLeave={scheduleCloseMenu}
                      className="wm-menu-enter wm-nav-glass absolute top-[calc(100%+10px)] left-0 z-50 w-[520px] rounded-[28px] p-4 shadow-[var(--shadow-popover)]"
                    >
                      <div className="eyebrow-kicker px-2.5 pb-3 text-[var(--brand-orange)]">
                        {menuData.kicker}
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {menuData.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleLinkClick(item.href, item.external)}
                              className="group flex cursor-pointer items-start gap-3 rounded-2xl p-2.5 text-left transition-colors hover:bg-[var(--muted)]"
                            >
                              <span
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
                                style={{
                                  backgroundColor: `color-mix(in srgb, ${item.tint} 15%, var(--muted))`,
                                  color: item.tint,
                                }}
                              >
                                <Icon className="h-4.5 w-4.5" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-1 text-[14px] font-semibold leading-snug text-[var(--ink)]">
                                  <span className="truncate">{item.label}</span>
                                  {item.external && (
                                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted-fg)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                  )}
                                </span>
                                <span className="mt-0.5 block line-clamp-1 text-[12px] text-[var(--muted-fg)]">
                                  {item.subtitle}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 3. Live Instant Search Pill */}
          <form
            onSubmit={handleSearchSubmit}
            className="pointer-events-auto relative min-w-0 flex-1 max-w-[340px] ml-auto"
          >
            <div className="wm-nav-glass flex h-14 items-center gap-2.5 rounded-[20px] px-4">
              <Search className="h-4 w-4 shrink-0 text-[var(--muted-fg)]" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => {
                  setSearchFocused(true);
                  setOpenMenu(null);
                }}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                aria-label={t.nav.searchPlaceholder}
                className="w-full min-w-0 bg-transparent text-[14px] text-[var(--ink)] placeholder:text-[var(--muted-fg)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Очистить поиск"
                  className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--ink)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            {showSearchDropdown && renderSearchDropdown()}
          </form>

          {/* 4. Theme Toggle Pill */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.nav.themeLight : t.nav.themeDark}
            title={isDark ? t.nav.themeLight : t.nav.themeDark}
            className="wm-nav-glass pointer-events-auto inline-flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-[20px] text-[var(--ink)]"
          >
            {isDark ? <Sun className="h-5 w-5 text-[#FFA800]" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* 5. Cart Pill with Spring-Pop Emerald Badge */}
          <button
            type="button"
            onClick={() => handleLinkClick('/cart')}
            className={`wm-nav-glass pointer-events-auto relative inline-flex h-14 shrink-0 cursor-pointer items-center gap-2.5 rounded-[20px] px-5 text-[14px] font-semibold tracking-[-0.025em] whitespace-nowrap ${
              isActive('/cart') ? 'text-[var(--brand-action)]' : 'text-[var(--ink)]'
            }`}
          >
            <ShoppingBag className="h-4.5 w-4.5 shrink-0" />
            <span>{t.nav.cart}</span>
            {itemCount > 0 && (
              <span
                key={pulseKey}
                className="cart-pop tabular-nums absolute top-1.5 right-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[var(--brand-emerald-dark)] px-1 text-[11px] font-bold leading-none text-white shadow-sm"
              >
                {itemCount}
              </span>
            )}
          </button>

          {/* 6. Primary Dark Ink Copy-IP Pill */}
          <button
            type="button"
            onClick={handleCopyIp}
            className="wm-cta-lift pointer-events-auto inline-flex h-14 shrink-0 cursor-pointer items-center gap-2.5 rounded-[20px] bg-[var(--ink)] px-5 text-[14px] font-semibold text-[var(--bg-canvas)] shadow-[0_14px_30px_-20px_rgba(23,23,21,0.7)] whitespace-nowrap"
            title={t.hero.copyIpLabel}
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
              {status.isLive && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  status.isLive ? 'bg-emerald-400' : 'bg-[#FFA800]'
                }`}
              />
            </span>
            <span className="font-mono text-[13px] tracking-tight">
              {copied ? t.hero.copiedLabel : SERVER_INFO.ip}
            </span>
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 opacity-70" />
            )}
          </button>
        </nav>

        {/* Mobile & Tablet 3-Slot Floating Bar (< 1280px) */}
        <nav
          aria-label="Мобильная навигация"
          className="mx-auto grid max-w-[1440px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 py-3 sm:px-6 xl:hidden"
        >
          {/* Slot 1: Brand Pill */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className="wm-nav-glass wm-nav-glass--brand pointer-events-auto inline-flex h-12 cursor-pointer items-center rounded-[16px] px-3 sm:px-4"
            aria-label="Laconio — на главную"
          >
            <LaconioLogo
              size={24}
              showWordmark
              wordmarkClassName="hidden sm:inline text-[15px]"
            />
          </button>

          {/* Slot 2: Search Pill */}
          <form onSubmit={handleSearchSubmit} className="pointer-events-auto relative min-w-0">
            <div className="wm-nav-glass flex h-12 items-center gap-2 rounded-[16px] px-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--muted-fg)]" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                aria-label={t.nav.searchPlaceholder}
                className="w-full min-w-0 bg-transparent text-[16px] sm:text-[14px] text-[var(--ink)] placeholder:text-[var(--muted-fg)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Очистить"
                  className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--muted-fg)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            {showSearchDropdown && renderSearchDropdown()}
          </form>

          {/* Slot 3: Cart + Menu Buttons */}
          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleLinkClick('/cart')}
              aria-label={t.nav.cart}
              className="wm-nav-glass relative inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-[16px] text-[var(--ink)]"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {itemCount > 0 && (
                <span
                  key={pulseKey}
                  className="cart-pop tabular-nums absolute top-1 right-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[var(--brand-emerald-dark)] px-1 text-[10px] font-bold leading-none text-white"
                >
                  {itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Открыть меню"
              aria-expanded={mobileOpen}
              className="wm-nav-glass inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-[16px] text-[var(--ink)]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Height Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 flex w-full max-w-[380px] flex-col bg-[var(--bg-canvas)] text-[var(--ink)] shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
                <button
                  type="button"
                  onClick={() => handleLinkClick('/')}
                  className="inline-flex cursor-pointer items-center"
                >
                  <LaconioLogo size={26} showWordmark />
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={isDark ? t.nav.themeLight : t.nav.themeDark}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)]"
                  >
                    {isDark ? (
                      <Sun className="h-4.5 w-4.5 text-[#FFA800]" />
                    ) : (
                      <Moon className="h-4.5 w-4.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Закрыть меню"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-5 py-5">
                {/* Live Server IP Card */}
                <button
                  type="button"
                  onClick={handleCopyIp}
                  className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-[var(--ink)] px-4 py-3.5 text-left text-[var(--bg-canvas)]"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] opacity-75">
                      <span
                        className={`inline-block h-2 w-2 rounded-full ${
                          status.isLive ? 'bg-emerald-400' : 'bg-[#FFA800]'
                        }`}
                      />
                      <span>
                        {status.isLive
                          ? `${status.online}/${status.max} ${t.hero.onlineLabel}`
                          : `Java ${SERVER_INFO.version}`}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[15px] font-semibold">
                      {SERVER_INFO.ip}
                    </div>
                  </div>
                  <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/15 px-3 text-[12px] font-semibold">
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? t.hero.copiedLabel : 'IP'}</span>
                  </span>
                </button>

                {/* Menu Groups */}
                {(['store', 'server', 'community'] as const).map((groupKey) => {
                  const group = menus[groupKey];
                  return (
                    <div key={groupKey} className="mt-6">
                      <div className="eyebrow-kicker mb-2.5 text-[var(--brand-orange)]">
                        {group.kicker}
                      </div>
                      <div className="flex flex-col gap-1">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleLinkClick(item.href, item.external)}
                              className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--muted)]"
                            >
                              <span
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                                style={{
                                  backgroundColor: `color-mix(in srgb, ${item.tint} 15%, var(--muted))`,
                                  color: item.tint,
                                }}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-[14px] font-semibold text-[var(--ink)]">
                                  {item.label}
                                </span>
                                <span className="block truncate text-[12px] text-[var(--muted-fg)]">
                                  {item.subtitle}
                                </span>
                              </span>
                              {item.external && (
                                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--muted-fg)]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Drawer Footer: Locale & Currency Switchers */}
              <div className="border-t border-[var(--border)] bg-[var(--muted)]/50 px-5 py-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--card)] p-1">
                    {LOCALE_OPTIONS.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => setLocale(opt.code)}
                        className={`cursor-pointer rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors ${
                          locale === opt.code
                            ? 'bg-[var(--ink)] text-[var(--bg-canvas)]'
                            : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {opt.shortLabel}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--card)] p-1">
                    {CURRENCY_OPTIONS.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => setCurrency(opt.code)}
                        className={`cursor-pointer rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors ${
                          currency === opt.code
                            ? 'bg-[var(--brand-action)] text-white'
                            : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {opt.symbol}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
