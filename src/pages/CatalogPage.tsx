import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Coins, HelpCircle, PackageSearch, RotateCcw, X } from 'lucide-react';
import {
  CatalogToolbar,
  FacetSidebar,
  PRICE_BUCKETS,
  ProductCard,
  ProductListRow,
  cycleTriState,
  type CatalogSortKey,
  type CatalogViewMode,
  type PriceBucketId,
  type TriState,
} from '@/components/store';
import { PillButton } from '@/components/ui';
import { useLocale, useRouter } from '@/context';
import {
  CATALOG_CATEGORIES,
  CATALOG_FILTER_FACETS,
  CATALOG_PRODUCTS,
  type ProductCategory,
  type ProductTag,
} from '@/data/catalog';
import { getTranslation } from '@/data/i18n';

const VALID_CATEGORIES = new Set<ProductCategory>([
  'subscriptions',
  'kits',
  'building',
  'currency',
]);

export function CatalogPage() {
  const { locale } = useLocale();
  const { query, navigate, setQueryParams } = useRouter();
  const t = getTranslation(locale).catalog;

  const initialCat =
    query.category && VALID_CATEGORIES.has(query.category as ProductCategory)
      ? (query.category as ProductCategory)
      : null;

  const [search, setSearch] = useState(query.q ?? '');
  const [sort, setSort] = useState<CatalogSortKey>('popular');
  const [view, setView] = useState<CatalogViewMode>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [categoryStates, setCategoryStates] = useState<Partial<Record<ProductCategory, TriState>>>(
    () => (initialCat ? { [initialCat]: 'include' } : {}),
  );
  const [tagStates, setTagStates] = useState<Partial<Record<ProductTag, TriState>>>({});
  const [priceBucket, setPriceBucket] = useState<PriceBucketId | null>(null);

  // Sync incoming URL query changes (e.g. header dropdown links like /catalog?category=kits)
  useEffect(() => {
    const qParam = query.q ?? '';
    setSearch(qParam);
  }, [query.q]);

  useEffect(() => {
    const catParam = query.category;
    if (catParam && VALID_CATEGORIES.has(catParam as ProductCategory)) {
      setCategoryStates({ [catParam as ProductCategory]: 'include' });
    } else if (catParam === undefined) {
      // Leave untouched unless user explicitly navigated to bare /catalog from dropdown
    }
  }, [query.category]);

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setQueryParams({ q: val || null }, { replace: true });
  };

  const handleQuickCategory = (catId: ProductCategory | null) => {
    if (!catId) {
      setCategoryStates({});
      setQueryParams({ category: null }, { replace: true });
      return;
    }
    const isAlreadySingleActive =
      categoryStates[catId] === 'include' &&
      Object.values(categoryStates).filter((s) => s && s !== 'neutral').length === 1;

    if (isAlreadySingleActive) {
      setCategoryStates({});
      setQueryParams({ category: null }, { replace: true });
    } else {
      setCategoryStates({ [catId]: 'include' });
      setQueryParams({ category: catId }, { replace: true });
    }
  };

  const handleToggleCategory = (id: ProductCategory) => {
    setCategoryStates((prev) => {
      const nextState = cycleTriState(prev[id]);
      const next = { ...prev };
      if (nextState === 'neutral') {
        delete next[id];
      } else {
        next[id] = nextState;
      }
      const included = (Object.entries(next) as [ProductCategory, TriState][])
        .filter(([, s]) => s === 'include')
        .map(([k]) => k);
      setQueryParams({ category: included.length === 1 ? included[0] : null }, { replace: true });
      return next;
    });
  };

  const handleToggleTag = (id: ProductTag) => {
    setTagStates((prev) => {
      const nextState = cycleTriState(prev[id]);
      const next = { ...prev };
      if (nextState === 'neutral') {
        delete next[id];
      } else {
        next[id] = nextState;
      }
      return next;
    });
  };

  const handleResetAll = () => {
    setSearch('');
    setCategoryStates({});
    setTagStates({});
    setPriceBucket(null);
    setSort('popular');
    setQueryParams({ q: null, category: null }, { replace: true });
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      subscriptions: 0,
      kits: 0,
      building: 0,
      currency: 0,
    };
    for (const p of CATALOG_PRODUCTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();

    const includedCats = (Object.entries(categoryStates) as [ProductCategory, TriState][])
      .filter(([, s]) => s === 'include')
      .map(([k]) => k);
    const excludedCats = new Set(
      (Object.entries(categoryStates) as [ProductCategory, TriState][])
        .filter(([, s]) => s === 'exclude')
        .map(([k]) => k),
    );

    const includedTags = (Object.entries(tagStates) as [ProductTag, TriState][])
      .filter(([, s]) => s === 'include')
      .map(([k]) => k);
    const excludedTags = (Object.entries(tagStates) as [ProductTag, TriState][])
      .filter(([, s]) => s === 'exclude')
      .map(([k]) => k);

    const activeBucket = priceBucket
      ? PRICE_BUCKETS.find((b) => b.id === priceBucket) ?? null
      : null;

    const list = CATALOG_PRODUCTS.filter((item) => {
      if (includedCats.length > 0 && !includedCats.includes(item.category)) return false;
      if (excludedCats.has(item.category)) return false;

      if (includedTags.length > 0 && !includedTags.every((tag) => item.tags.includes(tag))) {
        return false;
      }
      if (excludedTags.some((tag) => item.tags.includes(tag))) {
        return false;
      }

      if (activeBucket) {
        if (item.fromLakoin < activeBucket.min || item.fromLakoin > activeBucket.max) {
          return false;
        }
      }

      if (q) {
        const hay = `${item.name} ${item.shortTagline} ${item.description} ${item.highlights.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sort === 'popular') {
      sorted.sort((a, b) => (a.popularRank ?? 999) - (b.popularRank ?? 999));
    } else if (sort === 'price-asc') {
      sorted.sort((a, b) => a.fromLakoin - b.fromLakoin);
    } else if (sort === 'price-desc') {
      sorted.sort((a, b) => b.fromLakoin - a.fromLakoin);
    } else if (sort === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, locale));
    }
    return sorted;
  }, [search, categoryStates, tagStates, priceBucket, sort, locale]);

  const activeChips = useMemo(() => {
    const chips: {
      key: string;
      label: string;
      mode: 'include' | 'exclude' | 'price';
      onRemove: () => void;
    }[] = [];

    (Object.entries(categoryStates) as [ProductCategory, TriState][]).forEach(([catId, state]) => {
      if (!state || state === 'neutral') return;
      const meta = CATALOG_CATEGORIES.find((c) => c.id === catId);
      if (!meta) return;
      chips.push({
        key: `cat-${catId}`,
        label: meta.label,
        mode: state,
        onRemove: () =>
          setCategoryStates((prev) => {
            const next = { ...prev };
            delete next[catId];
            return next;
          }),
      });
    });

    (Object.entries(tagStates) as [ProductTag, TriState][]).forEach(([tagId, state]) => {
      if (!state || state === 'neutral') return;
      const meta = CATALOG_FILTER_FACETS.find((f) => f.id === tagId);
      if (!meta) return;
      chips.push({
        key: `tag-${tagId}`,
        label: meta.label,
        mode: state,
        onRemove: () =>
          setTagStates((prev) => {
            const next = { ...prev };
            delete next[tagId];
            return next;
          }),
      });
    });

    if (priceBucket) {
      const bucket = PRICE_BUCKETS.find((b) => b.id === priceBucket);
      if (bucket) {
        chips.push({
          key: `price-${bucket.id}`,
          label:
            locale === 'uk'
              ? bucket.labelUk
              : locale === 'en'
                ? bucket.labelEn
                : bucket.labelRu,
          mode: 'price',
          onRemove: () => setPriceBucket(null),
        });
      }
    }

    return chips;
  }, [categoryStates, tagStates, priceBucket, locale]);

  const activeFilterCount = activeChips.length + (search.trim() ? 1 : 0);

  const singleIncludedCat = useMemo(() => {
    const active = (Object.entries(categoryStates) as [ProductCategory, TriState][]).filter(
      ([, s]) => s && s !== 'neutral',
    );
    if (active.length === 1 && active[0][1] === 'include') return active[0][0];
    return null;
  }, [categoryStates]);

  const hasAnyCategoryFilter = Object.values(categoryStates).some((s) => s && s !== 'neutral');

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      {/* Editorial Store Header */}
      <header className="flex flex-col justify-between gap-5 pb-6 md:flex-row md:items-end">
        <div className="max-w-[700px]">
          <p className="eyebrow-kicker text-[var(--brand-action)]">{t.kicker}</p>
          <h1 className="mt-2 text-[34px] font-bold leading-[1.04] tracking-[-0.045em] text-[var(--ink)] sm:text-[44px] lg:text-[50px]">
            {t.title}
          </h1>
          <p className="mt-3 text-[15px] leading-[1.55] text-[var(--muted-fg)] sm:text-[16px]">
            {t.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <PillButton
            variant="outline"
            size="sm"
            leftIcon={<HelpCircle className="h-4 w-4" />}
            onClick={() => navigate('/faq')}
          >
            {locale === 'uk'
              ? 'Як працює /donate'
              : locale === 'en'
                ? 'How /donate works'
                : 'Как работает /donate'}
          </PillButton>
          <PillButton
            variant="primary"
            size="sm"
            leftIcon={<Coins className="h-4 w-4" />}
            rightIcon={<ArrowUpRight className="h-4 w-4" />}
            onClick={() => navigate('/product/lakoin-300')}
          >
            {locale === 'uk'
              ? 'Поповнити Лакоїни'
              : locale === 'en'
                ? 'Top up Lakoins'
                : 'Пополнить Лакоины'}
          </PillButton>
        </div>
      </header>

      {/* Category Quick-Pills Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => handleQuickCategory(null)}
          className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[13.5px] font-semibold transition-all cursor-pointer ${
            !hasAnyCategoryFilter
              ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg-canvas)]'
              : 'border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--border-strong)]'
          }`}
        >
          <span>{t.allCategories}</span>
          <span className="tabular-nums text-[12px] opacity-70">{CATALOG_PRODUCTS.length}</span>
        </button>

        {CATALOG_CATEGORIES.map((cat) => {
          const active = singleIncludedCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleQuickCategory(cat.id)}
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[13.5px] font-semibold transition-all cursor-pointer ${
                active
                  ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg-canvas)]'
                  : 'border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: cat.accent }}
              />
              <span>{cat.label}</span>
              <span className="tabular-nums text-[12px] opacity-70">{cat.count}</span>
            </button>
          );
        })}
      </div>

      {/* Unified 42px Toolbar */}
      <div className="mb-6">
        <CatalogToolbar
          search={search}
          onSearchChange={handleSearchChange}
          sort={sort}
          onSortChange={setSort}
          view={view}
          onViewChange={setView}
          activeFilterCount={activeFilterCount}
          mobileFiltersOpen={mobileFiltersOpen}
          onToggleMobileFilters={() => setMobileFiltersOpen((v) => !v)}
        />
      </div>

      {/* Main 2-Column Catalog Body */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[248px_minmax(0,1fr)]">
        {/* Left Facet Sidebar (desktop always visible, mobile collapsible) */}
        <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:block`}>
          <FacetSidebar
            categoryStates={categoryStates}
            tagStates={tagStates}
            priceBucket={priceBucket}
            onToggleCategory={handleToggleCategory}
            onToggleTag={handleToggleTag}
            onSelectPriceBucket={setPriceBucket}
            onResetAll={handleResetAll}
            activeFilterCount={activeFilterCount}
            categoryCounts={categoryCounts}
          />
        </div>

        {/* Right Product Listing */}
        <div className="min-w-0">
          {/* Active filter chips + results counter */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12.5px] font-medium transition-opacity hover:opacity-80 cursor-pointer ${
                    chip.mode === 'exclude'
                      ? 'border-red-500/30 bg-red-500/10 text-[#C4122C] dark:text-red-300 line-through'
                      : chip.mode === 'include'
                        ? 'border-emerald-500/30 bg-emerald-500/12 text-[#006E37] dark:text-emerald-300'
                        : 'border-[var(--border-strong)] bg-[var(--muted)] text-[var(--ink)]'
                  }`}
                >
                  <span>{chip.label}</span>
                  <X className="h-3 w-3 shrink-0" />
                </button>
              ))}
              {activeChips.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium text-[var(--muted-fg)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{t.filtersReset}</span>
                </button>
              )}
            </div>

            <p className="tabular-nums ml-auto text-[13.5px] font-medium text-[var(--muted-fg)]">
              <strong className="font-semibold text-[var(--ink)]">
                {filteredProducts.length}
              </strong>{' '}
              {t.itemsCount}
            </p>
          </div>

          {/* Empty state */}
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[28px] border border-[var(--border)] bg-[var(--card)] px-6 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--muted)] text-[var(--muted-fg)]">
                <PackageSearch className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-[20px] font-bold tracking-[-0.02em] text-[var(--ink)]">
                {t.emptyTitle}
              </h2>
              <p className="mt-1.5 max-w-[400px] text-[14px] text-[var(--muted-fg)]">
                {t.emptySubtitle}
              </p>
              <div className="mt-5">
                <PillButton
                  variant="ink"
                  size="md"
                  leftIcon={<RotateCcw className="h-4 w-4" />}
                  onClick={handleResetAll}
                >
                  {t.emptyReset}
                </PillButton>
              </div>
            </div>
          ) : view === 'grid' ? (
            <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProducts.map((product) => (
                <ProductListRow key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
