import type { CurrencyCode, LocalizedString } from './i18n';

export type ProductKind = 'rank' | 'case' | 'pass' | 'currency' | 'cosmetic' | 'service';

export interface StoreCategory {
  id: string;
  slug: string;
  label: LocalizedString;
  description?: LocalizedString;
  icon?: string;
  badge?: LocalizedString;
}

export interface ProductDurationOption {
  id: string;
  label: LocalizedString;
  days: number | null;
  price: number;
  originalPrice?: number;
}

export interface ProductPerk {
  id: string;
  text: LocalizedString;
  highlight?: boolean;
  command?: string;
}

export interface StoreProduct {
  id: string;
  slug: string;
  categoryId: string;
  kind: ProductKind;
  name: LocalizedString;
  tagline?: LocalizedString;
  description: LocalizedString;
  price: number;
  originalPrice?: number;
  baseCurrency: CurrencyCode;
  badge?: LocalizedString;
  accentColor?: string;
  image?: string;
  featured?: boolean;
  popular?: boolean;
  durations?: ProductDurationOption[];
  perks?: ProductPerk[];
  commands?: string[];
  tags?: string[];
}
