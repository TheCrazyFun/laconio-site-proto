export type LocaleCode = 'ru' | 'uk' | 'en';

export type CurrencyCode = 'LAKOIN' | 'UAH';

export type ThemeMode = 'light' | 'dark';

export type LocalizedString = string | Partial<Record<LocaleCode, string>>;

export interface LocaleOption {
  code: LocaleCode;
  shortLabel: string;
  nativeLabel: string;
  flag: string;
}

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  label: string;
}

/** @deprecated Legacy Phase-1 alias kept for smooth transition */
export interface CurrencyConfig {
  code: string;
  symbol: string;
  label: string;
  rateFromBase: number;
  position: 'prefix' | 'suffix';
}

/** @deprecated Legacy Phase-1 alias kept for smooth transition */
export interface LocaleConfig {
  code: LocaleCode;
  label: string;
  nativeLabel: string;
  defaultCurrency: string;
}
