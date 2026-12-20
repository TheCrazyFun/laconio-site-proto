import {
  ArrowUpDown,
  LayoutGrid,
  List,
  Search,
  Share2,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useLocale } from '@/context';
import { getTranslation } from '@/data/i18n';
import { useCopyToClipboard } from '@/hooks';

export type CatalogSortKey = 'popular' | 'price-asc' | 'price-desc' | 'name';
export type CatalogViewMode = 'grid' | 'list';

export interface CatalogToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: CatalogSortKey;
  onSortChange: (value: CatalogSortKey) => void;
  view: CatalogViewMode;
  onViewChange: (value: CatalogViewMode) => void;
  activeFilterCount: number;
  mobileFiltersOpen: boolean;
  onToggleMobileFilters: () => void;
}

export function CatalogToolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  view,
  onViewChange,
  activeFilterCount,
  mobileFiltersOpen,
  onToggleMobileFilters,
}: CatalogToolbarProps) {
  const { locale, currency, setCurrency } = useLocale();
  const t = getTranslation(locale).catalog;
  const { copy } = useCopyToClipboard();

  const handleShare = () => {
    void copy(window.location.href, {
      toastTitle: t.shareCopied,
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {/* Mobile filters toggle (< lg) */}
      <button
        type="button"
        onClick={onToggleMobileFilters}
        aria-expanded={mobileFiltersOpen}
        className={`inline-flex h-[42px] items-center gap-2 rounded-xl border px-3.5 text-[13.5px] font-medium transition-colors lg:hidden cursor-pointer ${
          mobileFiltersOpen || activeFilterCount > 0
            ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg-canvas)]'
            : 'border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--border-strong)]'
        }`}
      >
        <SlidersHorizontal className="h-4 w-4" />
        <span>{t.filtersTitle}</span>
        {activeFilterCount > 0 && (
          <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand-emerald)] px-1.5 text-[11px] font-bold text-white">
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Instant search */}
      <div className="relative flex-1 min-w-[200px]">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--muted-fg)]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t.searchPlaceholder}
          aria-label={t.searchPlaceholder}
          className="h-[42px] w-full rounded-xl border border-[var(--border)] bg-[var(--card)] pr-9 pl-10 text-[14px] text-[var(--ink)] placeholder:text-[var(--muted-fg)] transition-colors focus:border-[var(--ink)] focus:outline-none"
        />
        {search && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Sort selector */}
      <div className="relative inline-flex h-[42px] items-center">
        <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[var(--muted-fg)]" />
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as CatalogSortKey)}
          aria-label={t.sortLabel}
          className="h-[42px] appearance-none rounded-xl border border-[var(--border)] bg-[var(--card)] pr-8 pl-8 text-[13.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] focus:border-[var(--ink)] focus:outline-none cursor-pointer"
        >
          <option value="popular">{t.sortPopular}</option>
          <option value="price-asc">{t.sortPriceAsc}</option>
          <option value="price-desc">{t.sortPriceDesc}</option>
          <option value="name">{t.sortName}</option>
        </select>
      </div>

      {/* Currency quick toggle */}
      <div
        role="group"
        aria-label="Currency toggle"
        className="inline-flex h-[42px] items-center rounded-xl border border-[var(--border)] bg-[var(--card)] p-1"
      >
        <button
          type="button"
          onClick={() => setCurrency('LAKOIN')}
          className={`h-full rounded-lg px-2.5 text-[13px] font-semibold transition-colors cursor-pointer ${
            currency === 'LAKOIN'
              ? 'bg-[var(--ink)] text-[var(--bg-canvas)]'
              : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
          }`}
        >
          Ł
        </button>
        <button
          type="button"
          onClick={() => setCurrency('UAH')}
          className={`h-full rounded-lg px-2.5 text-[13px] font-semibold transition-colors cursor-pointer ${
            currency === 'UAH'
              ? 'bg-[var(--ink)] text-[var(--bg-canvas)]'
              : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
          }`}
        >
          ₴
        </button>
      </div>

      {/* Grid / List segmented view switcher */}
      <div
        role="group"
        aria-label="View mode"
        className="inline-flex h-[42px] items-center rounded-xl border border-[var(--border)] bg-[var(--card)] p-1"
      >
        <button
          type="button"
          onClick={() => onViewChange('grid')}
          aria-pressed={view === 'grid'}
          title="Grid view"
          className={`inline-flex h-full w-8 items-center justify-center rounded-lg transition-colors cursor-pointer ${
            view === 'grid'
              ? 'bg-[var(--ink)] text-[var(--bg-canvas)]'
              : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
          }`}
        >
          <LayoutGrid className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onViewChange('list')}
          aria-pressed={view === 'list'}
          title="List view"
          className={`inline-flex h-full w-8 items-center justify-center rounded-lg transition-colors cursor-pointer ${
            view === 'list'
              ? 'bg-[var(--ink)] text-[var(--bg-canvas)]'
              : 'text-[var(--muted-fg)] hover:text-[var(--ink)]'
          }`}
        >
          <List className="h-4 w-4" />
        </button>
      </div>

      {/* Share current filter selection */}
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex h-[42px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3.5 text-[13.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--muted)] cursor-pointer"
      >
        <Share2 className="h-3.5 w-3.5 text-[var(--muted-fg)]" />
        <span className="hidden sm:inline">{t.shareLabel}</span>
      </button>
    </div>
  );
}
