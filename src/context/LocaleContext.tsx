import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  CurrencyCode,
  CurrencyOption,
  LocaleCode,
  LocaleOption,
  LocalizedString,
} from '@/types';

const LOCALE_STORAGE_KEY = 'laconio-locale';
const CURRENCY_STORAGE_KEY = 'laconio-currency';

/** Official Laconio exchange rate: 1 UAH (₴) = 2 Lakoins (Ł) */
export const LAKOIN_PER_UAH = 2;

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: 'ru', shortLabel: 'RU', nativeLabel: 'Русский', flag: '🇷🇺' },
  { code: 'uk', shortLabel: 'UK', nativeLabel: 'Українська', flag: '🇺🇦' },
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', flag: '🇬🇧' },
];

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: 'LAKOIN', symbol: 'Ł', label: 'Лакоины (Ł)' },
  { code: 'UAH', symbol: '₴', label: 'Гривна (₴)' },
];

export function lakoinToUah(lakoin: number): number {
  if (!Number.isFinite(lakoin) || lakoin <= 0) return 0;
  return Math.ceil(lakoin / LAKOIN_PER_UAH);
}

export function formatNumberWithSpaces(amount: number): string {
  const rounded = Math.round(amount);
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

interface LocaleContextValue {
  locale: LocaleCode;
  currency: CurrencyCode;
  localeOption: LocaleOption;
  currencyOption: CurrencyOption;
  setLocale: (locale: LocaleCode) => void;
  setCurrency: (currency: CurrencyCode) => void;
  toggleCurrency: () => void;
  toUah: (lakoin: number) => number;
  formatPrice: (lakoin: number, overrideCurrency?: CurrencyCode) => string;
  formatSecondaryPrice: (lakoin: number) => string;
  tLocal: (value: LocalizedString) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readInitialLocale(): LocaleCode {
  if (typeof window === 'undefined') return 'ru';
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'ru' || saved === 'uk' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access failures
  }
  return 'ru';
}

function readInitialCurrency(): CurrencyCode {
  if (typeof window === 'undefined') return 'LAKOIN';
  try {
    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (saved === 'LAKOIN' || saved === 'UAH') {
      return saved;
    }
  } catch {
    // Ignore storage access failures
  }
  return 'LAKOIN';
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(readInitialLocale);
  const [currency, setCurrencyState] = useState<CurrencyCode>(readInitialCurrency);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage failures
    }
  }, [locale]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage failures
    }
  }, [currency]);

  const setLocale = useCallback((next: LocaleCode) => {
    setLocaleState(next);
  }, []);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
  }, []);

  const toggleCurrency = useCallback(() => {
    setCurrencyState((prev) => (prev === 'LAKOIN' ? 'UAH' : 'LAKOIN'));
  }, []);

  const formatPrice = useCallback(
    (lakoin: number, overrideCurrency?: CurrencyCode): string => {
      const target = overrideCurrency ?? currency;
      if (target === 'UAH') {
        return `${formatNumberWithSpaces(lakoinToUah(lakoin))} ₴`;
      }
      return `${formatNumberWithSpaces(lakoin)} Ł`;
    },
    [currency],
  );

  const formatSecondaryPrice = useCallback(
    (lakoin: number): string => {
      if (currency === 'LAKOIN') {
        return `≈ ${formatNumberWithSpaces(lakoinToUah(lakoin))} ₴`;
      }
      return `${formatNumberWithSpaces(lakoin)} Ł`;
    },
    [currency],
  );

  const tLocal = useCallback(
    (value: LocalizedString): string => {
      if (typeof value === 'string') return value;
      return value[locale] ?? value.ru ?? value.uk ?? value.en ?? '';
    },
    [locale],
  );

  const localeOption = useMemo(
    () => LOCALE_OPTIONS.find((opt) => opt.code === locale) ?? LOCALE_OPTIONS[0],
    [locale],
  );

  const currencyOption = useMemo(
    () => CURRENCY_OPTIONS.find((opt) => opt.code === currency) ?? CURRENCY_OPTIONS[0],
    [currency],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      currency,
      localeOption,
      currencyOption,
      setLocale,
      setCurrency,
      toggleCurrency,
      toUah: lakoinToUah,
      formatPrice,
      formatSecondaryPrice,
      tLocal,
    }),
    [
      locale,
      currency,
      localeOption,
      currencyOption,
      setLocale,
      setCurrency,
      toggleCurrency,
      formatPrice,
      formatSecondaryPrice,
      tLocal,
    ],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return ctx;
}
