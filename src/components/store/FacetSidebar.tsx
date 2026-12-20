import { useState } from 'react';
import { Check, ChevronDown, RotateCcw, X } from 'lucide-react';
import { useLocale } from '@/context';
import {
  CATALOG_CATEGORIES,
  CATALOG_FILTER_FACETS,
  type ProductCategory,
  type ProductTag,
} from '@/data/catalog';
import { getTranslation } from '@/data/i18n';

export type TriState = 'neutral' | 'include' | 'exclude';

export type PriceBucketId = 'under-100' | '100-250' | '250-600' | 'over-600';

export interface PriceBucket {
  id: PriceBucketId;
  labelRu: string;
  labelUk: string;
  labelEn: string;
  min: number;
  max: number;
}

export const PRICE_BUCKETS: PriceBucket[] = [
  { id: 'under-100', labelRu: 'До 100 Ł', labelUk: 'До 100 Ł', labelEn: 'Up to 100 Ł', min: 0, max: 100 },
  { id: '100-250', labelRu: '100 – 250 Ł', labelUk: '100 – 250 Ł', labelEn: '100 – 250 Ł', min: 101, max: 250 },
  { id: '250-600', labelRu: '250 – 600 Ł', labelUk: '250 – 600 Ł', labelEn: '250 – 600 Ł', min: 251, max: 600 },
  { id: 'over-600', labelRu: 'От 600 Ł', labelUk: 'Від 600 Ł', labelEn: '600+ Ł', min: 601, max: 999999 },
];

export function cycleTriState(current: TriState | undefined): TriState {
  if (!current || current === 'neutral') return 'include';
  if (current === 'include') return 'exclude';
  return 'neutral';
}

export interface FacetSidebarProps {
  categoryStates: Partial<Record<ProductCategory, TriState>>;
  tagStates: Partial<Record<ProductTag, TriState>>;
  priceBucket: PriceBucketId | null;
  onToggleCategory: (id: ProductCategory) => void;
  onToggleTag: (id: ProductTag) => void;
  onSelectPriceBucket: (id: PriceBucketId | null) => void;
  onResetAll: () => void;
  activeFilterCount: number;
  categoryCounts: Record<ProductCategory, number>;
}

interface TriStateRowProps {
  label: string;
  state: TriState;
  count?: number;
  onClick: () => void;
}

function TriStateRow({ label, state, count, onClick }: TriStateRowProps) {
  const isIncluded = state === 'include';
  const isExcluded = state === 'exclude';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex w-full items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left text-[13.5px] transition-all cursor-pointer ${
        isIncluded
          ? 'border-emerald-500/35 bg-emerald-500/12 text-[var(--ink)] font-medium'
          : isExcluded
            ? 'border-red-500/30 bg-red-500/10 text-[var(--muted-fg)]'
            : 'border-transparent hover:bg-[var(--muted)] text-[var(--ink)]'
      }`}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <span
          className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition-colors ${
            isIncluded
              ? 'border-[#019249] bg-[#019249] text-white'
              : isExcluded
                ? 'border-[#DC2626] bg-[#DC2626] text-white'
                : 'border-[var(--border-strong)] bg-[var(--card)] group-hover:border-[var(--ink)]'
          }`}
        >
          {isIncluded && <Check className="h-3 w-3 stroke-[3]" />}
          {isExcluded && <X className="h-3 w-3 stroke-[3]" />}
        </span>
        <span className={`truncate ${isExcluded ? 'line-through opacity-75' : ''}`}>
          {label}
        </span>
      </span>
      {typeof count === 'number' && (
        <span className="tabular-nums shrink-0 text-[12px] text-[var(--muted-fg)]">
          {count}
        </span>
      )}
    </button>
  );
}

export function FacetSidebar({
  categoryStates,
  tagStates,
  priceBucket,
  onToggleCategory,
  onToggleTag,
  onSelectPriceBucket,
  onResetAll,
  activeFilterCount,
  categoryCounts,
}: FacetSidebarProps) {
  const { locale } = useLocale();
  const t = getTranslation(locale).catalog;

  const [openGroups, setOpenGroups] = useState({
    categories: true,
    features: true,
    price: true,
  });

  const toggleGroup = (key: keyof typeof openGroups) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const priceHeading =
    locale === 'uk' ? 'Ціна (Лакоїни)' : locale === 'en' ? 'Price range' : 'Цена (Лакоины)';

  return (
    <aside className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-4 lg:sticky lg:top-[98px]">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <h2 className="text-[15px] font-semibold text-[var(--ink)]">{t.filtersTitle}</h2>
          {activeFilterCount > 0 && (
            <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand-emerald-dark)] px-1.5 text-[11px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[12px] font-medium text-[var(--muted-fg)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{t.filtersReset}</span>
          </button>
        )}
      </div>

      {/* Tri-state hint */}
      <p className="mt-2.5 text-[11.5px] leading-snug text-[var(--muted-fg)]">
        {t.filtersHint}
      </p>

      {/* Group 1: Categories */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => toggleGroup('categories')}
          className="flex w-full items-center justify-between py-1.5 text-[12px] font-semibold tracking-wider text-[var(--muted-fg)] uppercase cursor-pointer"
        >
          <span>{t.categoriesGroup}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openGroups.categories ? 'rotate-180' : ''}`}
          />
        </button>
        {openGroups.categories && (
          <div className="mt-1.5 space-y-1">
            {CATALOG_CATEGORIES.map((cat) => (
              <TriStateRow
                key={cat.id}
                label={cat.label}
                count={categoryCounts[cat.id] ?? cat.count}
                state={categoryStates[cat.id] ?? 'neutral'}
                onClick={() => onToggleCategory(cat.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Group 2: Features / Tags */}
      <div className="mt-4 border-t border-[var(--border)] pt-3.5">
        <button
          type="button"
          onClick={() => toggleGroup('features')}
          className="flex w-full items-center justify-between py-1.5 text-[12px] font-semibold tracking-wider text-[var(--muted-fg)] uppercase cursor-pointer"
        >
          <span>{t.featuresGroup}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openGroups.features ? 'rotate-180' : ''}`}
          />
        </button>
        {openGroups.features && (
          <div className="mt-1.5 space-y-1">
            {CATALOG_FILTER_FACETS.map((facet) => (
              <TriStateRow
                key={facet.id}
                label={facet.label}
                state={tagStates[facet.id] ?? 'neutral'}
                onClick={() => onToggleTag(facet.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Group 3: Price Range */}
      <div className="mt-4 border-t border-[var(--border)] pt-3.5">
        <button
          type="button"
          onClick={() => toggleGroup('price')}
          className="flex w-full items-center justify-between py-1.5 text-[12px] font-semibold tracking-wider text-[var(--muted-fg)] uppercase cursor-pointer"
        >
          <span>{priceHeading}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openGroups.price ? 'rotate-180' : ''}`}
          />
        </button>
        {openGroups.price && (
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {PRICE_BUCKETS.map((bucket) => {
              const active = priceBucket === bucket.id;
              const label =
                locale === 'uk'
                  ? bucket.labelUk
                  : locale === 'en'
                    ? bucket.labelEn
                    : bucket.labelRu;
              return (
                <button
                  key={bucket.id}
                  type="button"
                  onClick={() => onSelectPriceBucket(active ? null : bucket.id)}
                  className={`tabular-nums rounded-xl border px-2.5 py-2 text-[12px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg-canvas)]'
                      : 'border-[var(--border)] bg-[var(--bg-canvas)] text-[var(--ink)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
