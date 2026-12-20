import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  HelpCircle,
  MessageCircle,
  Scale,
  Search,
  X,
} from 'lucide-react';
import { AccordionList, type AccordionEntry } from '@/components/checkout';
import { PillButton, StatusPill } from '@/components/ui';
import { useLocale, useRouter } from '@/context';
import { getTranslation } from '@/data/i18n';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  RULE_CATEGORIES,
  type FaqCategoryId,
} from '@/data/rulesAndFaq';
import { SERVER_INFO } from '@/data/server';

export type FaqRulesTab = 'faq' | 'rules';

export interface FaqRulesPageProps {
  initialTab?: FaqRulesTab;
}

interface SidebarCategoryOption {
  id: string;
  label: string;
  count: number;
  badge?: string;
}

export function FaqRulesPage({ initialTab }: FaqRulesPageProps) {
  const { locale } = useLocale();
  const { pathname, navigate } = useRouter();
  const t = getTranslation(locale);

  const routeTab: FaqRulesTab =
    pathname === '/rules' ? 'rules' : pathname === '/faq' ? 'faq' : (initialTab ?? 'faq');

  const [activeTab, setActiveTab] = useState<FaqRulesTab>(routeTab);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setActiveTab(routeTab);
    setSelectedCategory('all');
  }, [routeTab]);

  const handleSwitchTab = (next: FaqRulesTab) => {
    setActiveTab(next);
    setSelectedCategory('all');
    setSearchQuery('');
    const targetPath = next === 'rules' ? '/rules' : '/faq';
    if (pathname !== targetPath) {
      navigate(targetPath, { replace: false, preserveScroll: true });
    }
  };

  const totalRulesCount = useMemo(
    () => RULE_CATEGORIES.reduce((sum, cat) => sum + cat.rules.length, 0),
    [],
  );

  const faqTagMap = useMemo<Record<FaqCategoryId, string>>(() => {
    return FAQ_CATEGORIES.reduce(
      (acc, cat) => {
        acc[cat.id] = cat.tag;
        return acc;
      },
      {} as Record<FaqCategoryId, string>,
    );
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Build Sidebar Category List with live counts
  const sidebarCategories = useMemo<SidebarCategoryOption[]>(() => {
    if (activeTab === 'faq') {
      const allLabel = t.faq.allCategories;
      return [
        { id: 'all', label: allLabel, count: FAQ_ITEMS.length },
        ...FAQ_CATEGORIES.map((cat) => ({
          id: cat.id,
          label: cat.label,
          count: FAQ_ITEMS.filter((item) => item.category === cat.id).length,
        })),
      ];
    }

    const allRulesLabel =
      locale === 'en' ? 'All sections (1.1–10)' : locale === 'uk' ? 'Усі розділи (1.1–10)' : 'Все разделы (1.1–10)';
    return [
      { id: 'all', label: allRulesLabel, count: totalRulesCount },
      ...RULE_CATEGORIES.map((cat) => ({
        id: cat.id,
        label: cat.title,
        badge: cat.badge,
        count: cat.rules.length,
      })),
    ];
  }, [activeTab, locale, t.faq.allCategories, totalRulesCount]);

  // Build filtered Accordion Entries
  const accordionItems = useMemo<AccordionEntry[]>(() => {
    if (activeTab === 'faq') {
      return FAQ_ITEMS.filter((item) => {
        if (selectedCategory !== 'all' && item.category !== selectedCategory) {
          return false;
        }
        if (!normalizedQuery) return true;
        const catTag = faqTagMap[item.category] ?? '';
        return (
          item.question.toLowerCase().includes(normalizedQuery) ||
          item.answer.toLowerCase().includes(normalizedQuery) ||
          catTag.toLowerCase().includes(normalizedQuery)
        );
      }).map((item) => ({
        id: item.id,
        categoryTag: faqTagMap[item.category] ?? 'FAQ',
        title: item.question,
        content: item.answer,
      }));
    }

    const entries: AccordionEntry[] = [];
    for (const cat of RULE_CATEGORIES) {
      if (selectedCategory !== 'all' && cat.id !== selectedCategory) continue;
      for (const rule of cat.rules) {
        const clauseTitle =
          locale === 'en'
            ? `Rule ${rule.code} — ${cat.title}`
            : locale === 'uk'
              ? `Пункт ${rule.code} — ${cat.title}`
              : `Пункт ${rule.code} — ${cat.title}`;

        const searchable = `${rule.code} ${cat.title} ${cat.badge} ${rule.text} ${rule.penalty ?? ''}`.toLowerCase();
        if (normalizedQuery && !searchable.includes(normalizedQuery)) {
          continue;
        }

        // First sentence or concise preview as accordion heading so every clause reads cleanly at a glance
        const conciseHeading =
          rule.text.length > 96
            ? `${rule.text.slice(0, 96).replace(/\s+\S*$/, '')}…`
            : rule.text;

        entries.push({
          id: `rule-${rule.code}`,
          badgeCode: rule.code,
          categoryTag: `${cat.badge} · ${cat.title}`,
          title: conciseHeading || clauseTitle,
          content: rule.text,
          penalty: rule.penalty,
          penaltyLabel: t.rules.penaltyLabel,
        });
      }
    }
    return entries;
  }, [activeTab, selectedCategory, normalizedQuery, faqTagMap, locale, t.rules.penaltyLabel]);

  const searchPlaceholder =
    activeTab === 'faq'
      ? t.faq.searchPlaceholder
      : locale === 'en'
        ? 'Search rules by clause number, keyword, or penalty (e.g. 1.1, /report, Towny)...'
        : locale === 'uk'
          ? 'Пошук за номером пункту, словом або покаранням (напр., 1.1, /report, бан)...'
          : 'Поиск по номеру пункта, слову или наказанию (напр., 1.1, /report, бан)...';

  const tabFaqLabel =
    locale === 'en' ? 'FAQ' : locale === 'uk' ? 'Часті питання' : 'Частые вопросы';
  const tabRulesLabel =
    locale === 'en'
      ? 'Server Rules 1.1–10'
      : locale === 'uk'
        ? 'Правила сервера 1.1–10'
        : 'Правила сервера 1.1–10';

  const discordTitle =
    locale === 'en'
      ? 'Didn’t find what you were looking for?'
      : locale === 'uk'
        ? 'Не знайшли відповідь або потрібна допомога?'
        : 'Не нашли ответ или нужна помощь администрации?';
  const discordSubtitle =
    locale === 'en'
      ? 'Open a support ticket in the official Laconio Discord server — staff respond daily.'
      : locale === 'uk'
        ? 'Напишіть у тікет офіційного Discord-сервера Laconio — адміністрація відповідає щодня.'
        : 'Напишите в тикет официального Discord-сервера Laconio — администрация отвечает ежедневно.';

  return (
    <section className="mx-auto max-w-[1320px] px-4 pt-8 pb-20 sm:px-6 sm:pt-14 sm:pb-28 lg:px-8">
      {/* Centered Hero Header + Segmented Pill Switcher + Search Bar */}
      <div className="mx-auto max-w-[780px] text-center">
        {/* Top Segmented Pill Switcher */}
        <div
          role="tablist"
          aria-label="Help center sections"
          className="mx-auto inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--card)] p-1.5 shadow-[var(--shadow-soft)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'faq'}
            onClick={() => handleSwitchTab('faq')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all sm:px-5 ${
              activeTab === 'faq'
                ? 'bg-[var(--ink)] text-[var(--bg-canvas)] shadow-sm'
                : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            <span>{tabFaqLabel}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums ${
                activeTab === 'faq'
                  ? 'bg-white/18 text-[var(--bg-canvas)] dark:bg-black/15'
                  : 'bg-[var(--muted)] text-[var(--muted-fg)]'
              }`}
            >
              {FAQ_ITEMS.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'rules'}
            onClick={() => handleSwitchTab('rules')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all sm:px-5 ${
              activeTab === 'rules'
                ? 'bg-[var(--ink)] text-[var(--bg-canvas)] shadow-sm'
                : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
            }`}
          >
            <Scale className="h-4 w-4" />
            <span>{tabRulesLabel}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums ${
                activeTab === 'rules'
                  ? 'bg-white/18 text-[var(--bg-canvas)] dark:bg-black/15'
                  : 'bg-[var(--muted)] text-[var(--muted-fg)]'
              }`}
            >
              {totalRulesCount}
            </span>
          </button>
        </div>

        <p className="eyebrow-kicker mt-7 text-[var(--brand-orange)]">
          {activeTab === 'faq' ? t.faq.kicker : t.rules.kicker}
        </p>

        <h1 className="display-h2-md mt-2.5 text-[var(--ink)]">
          {activeTab === 'faq' ? t.faq.title : t.rules.title}
        </h1>

        <p className="mx-auto mt-3.5 max-w-[600px] text-[15.5px] leading-relaxed text-[var(--muted-fg)] sm:text-[16.5px]">
          {activeTab === 'faq' ? t.faq.subtitle : t.rules.subtitle}
        </p>

        {/* Wide Centered Pill Search Bar */}
        <div className="relative mx-auto mt-7 max-w-[640px]">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4.5 h-4.5 w-4.5 -translate-y-1/2 text-[var(--muted-fg)]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="h-12 w-full rounded-full border border-[var(--border)] bg-[var(--card)] pr-12 pl-12 text-[16px] text-[var(--ink)] shadow-[0_12px_28px_-20px_rgba(23,23,21,0.22)] placeholder:text-[14px] placeholder:text-[var(--muted-fg)]/80 transition-colors focus:border-[var(--brand-emerald)] focus:outline-none sm:text-[15px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[var(--muted)] text-[var(--muted-fg)] transition-colors hover:bg-[var(--border)] hover:text-[var(--ink)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 2-Column Category Sidebar + Expandable Accordion Card */}
      <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Left: Vertical Category Pill List */}
        <aside aria-label="Categories" className="lg:sticky lg:top-[104px]">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {sidebarCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-full px-4 py-2.5 text-left text-[13.5px] transition-all lg:w-full ${
                    isSelected
                      ? 'border-2 border-[var(--ink)] bg-[var(--card)] font-semibold text-[var(--ink)] shadow-[0_8px_20px_-16px_rgba(23,23,21,0.35)]'
                      : 'border border-transparent bg-transparent font-medium text-[var(--muted-fg)] hover:border-[var(--border)] hover:bg-[var(--card)]/70 hover:text-[var(--ink)]'
                  }`}
                >
                  <span className="truncate">{cat.label}</span>
                  <span
                    className={`shrink-0 font-mono text-[12px] tabular-nums ${
                      isSelected ? 'font-bold text-[var(--ink)]' : 'text-[var(--muted-fg)]/80'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {activeTab === 'rules' && (
            <div className="mt-5 hidden rounded-[22px] border border-[var(--border)] bg-[var(--card)] p-4 lg:block">
              <StatusPill tone="orange" size="xs">
                laconio.me/rules
              </StatusPill>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-[var(--muted-fg)]">
                {locale === 'en'
                  ? 'Official Laconio Java 1.19.4 server charter. Use /report strictly for bugs and technical issues.'
                  : locale === 'uk'
                    ? 'Офіційний звід правил Laconio (Java 1.19.4). Команда /report призначена лише для повідомлень про баги.'
                    : 'Официальный свод правил Laconio (Java 1.19.4). Команда /report предназначена только для багов и недочётов.'}
              </p>
            </div>
          )}
        </aside>

        {/* Right: Signature wtmelon Expandable Accordion Card */}
        <div>
          {normalizedQuery && (
            <div className="mb-3 flex items-center justify-between px-1 text-[13px] text-[var(--muted-fg)]">
              <span>
                {locale === 'en' ? 'Matches found:' : locale === 'uk' ? 'Знайдено збігів:' : 'Найдено совпадений:'}{' '}
                <strong className="font-semibold tabular-nums text-[var(--ink)]">
                  {accordionItems.length}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="cursor-pointer font-semibold text-[var(--brand-action)] hover:underline"
              >
                {locale === 'en' ? 'Reset search' : locale === 'uk' ? 'Скинути пошук' : 'Сбросить поиск'}
              </button>
            </div>
          )}

          <AccordionList
            key={`${activeTab}-${selectedCategory}`}
            items={accordionItems}
            defaultOpenId={accordionItems[0]?.id ?? null}
            emptyState={
              <div className="mx-auto max-w-[420px] space-y-4">
                <p className="text-[15px] leading-relaxed text-[var(--muted-fg)]">
                  {t.faq.emptySearch}
                </p>
                <PillButton
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                >
                  {locale === 'en' ? 'Show all entries' : locale === 'uk' ? 'Показати всі пункти' : 'Показать все пункты'}
                </PillButton>
              </div>
            }
          />
        </div>
      </div>

      {/* Bottom Compact Discord Support Card */}
      <div className="mt-12 rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow-soft)] sm:mt-16 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500/12 text-[var(--brand-orange)]">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-[19px] font-semibold leading-snug tracking-[-0.02em] text-[var(--ink)] sm:text-[21px]">
                {discordTitle}
              </h2>
              <p className="mt-1 max-w-[560px] text-[14px] leading-relaxed text-[var(--muted-fg)]">
                {discordSubtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <PillButton
              as="a"
              href={SERVER_INFO.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              rightIcon={<ExternalLink className="h-4 w-4" />}
            >
              Discord Laconio
            </PillButton>

            <PillButton
              as="a"
              href={SERVER_INFO.wikiUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
              leftIcon={<BookOpen className="h-4 w-4" />}
            >
              Wiki
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
export default FaqRulesPage;
