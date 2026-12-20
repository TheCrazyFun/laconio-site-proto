import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AddToCartInput, CartItem, PromoResult } from '@/types';
import { lakoinToUah } from './LocaleContext';

const CART_STORAGE_KEY = 'laconio-cart-v1';

const PROMO_CODES: Record<string, { discountPercent: number; label: string }> = {
  LACONIO10: { discountPercent: 10, label: 'Скидка 10% по промокоду LACONIO10' },
  START: { discountPercent: 15, label: 'Стартовая скидка 15% по промокоду START' },
  WAR2026: { discountPercent: 20, label: 'Военная кампания −20% по промокоду WAR2026' },
};

interface PersistedCartState {
  items: CartItem[];
  promoCode: string | null;
}

interface CartContextValue {
  items: CartItem[];
  promoCode: string | null;
  promo: PromoResult | null;
  pulseKey: number;
  itemCount: number;
  /** Alias for itemCount */
  totalItems: number;
  subtotalLakoin: number;
  discountLakoin: number;
  totalLakoin: number;
  totalUah: number;
  savingsLakoin: number;
  addItem: (input: AddToCartInput) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  applyPromo: (rawCode: string) => PromoResult;
  clearPromo: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function makeCartKey(input: AddToCartInput): string {
  return input.key ?? `${input.productId}::${input.planId}::${input.termId}`;
}

function readPersistedCart(): PersistedCartState {
  if (typeof window === 'undefined') {
    return { items: [], promoCode: null };
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return { items: [], promoCode: null };
    const parsed = JSON.parse(raw) as Partial<PersistedCartState>;
    const items = Array.isArray(parsed.items)
      ? parsed.items.filter(
          (item): item is CartItem =>
            Boolean(item && typeof item.key === 'string' && typeof item.unitLakoin === 'number'),
        )
      : [];
    const promoCode =
      typeof parsed.promoCode === 'string' && PROMO_CODES[parsed.promoCode]
        ? parsed.promoCode
        : null;
    return { items, promoCode };
  } catch {
    return { items: [], promoCode: null };
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [initial] = useState<PersistedCartState>(readPersistedCart);
  const [items, setItems] = useState<CartItem[]>(initial.items);
  const [promoCode, setPromoCode] = useState<string | null>(initial.promoCode);
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    try {
      const payload: PersistedCartState = { items, promoCode };
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }
  }, [items, promoCode]);

  const addItem = useCallback((input: AddToCartInput) => {
    const key = makeCartKey(input);
    const qtyToAdd = Math.max(1, Math.floor(input.quantity ?? 1));

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(99, item.quantity + qtyToAdd) }
            : item,
        );
      }

      const nextItem: CartItem = {
        key,
        productId: input.productId,
        slug: input.slug,
        title: input.title,
        image: input.image,
        tint: input.tint,
        planId: input.planId,
        planLabel: input.planLabel,
        termId: input.termId,
        termLabel: input.termLabel,
        unitLakoin: input.unitLakoin,
        originalLakoin: input.originalLakoin,
        deliveryLabel: input.deliveryLabel,
        quantity: Math.min(99, qtyToAdd),
      };

      return [...prev, nextItem];
    });

    setPulseKey((prev) => prev + 1);
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const normalized = Math.floor(quantity);
    if (normalized <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(99, normalized) } : item,
      ),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode(null);
  }, []);

  const applyPromo = useCallback((rawCode: string): PromoResult => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      setPromoCode(null);
      return {
        valid: false,
        code: '',
        discountPercent: 0,
        message: 'Введите промокод',
      };
    }

    const match = PROMO_CODES[normalized];
    if (!match) {
      return {
        valid: false,
        code: normalized,
        discountPercent: 0,
        message: `Промокод «${normalized}» не найден`,
      };
    }

    setPromoCode(normalized);
    return {
      valid: true,
      code: normalized,
      discountPercent: match.discountPercent,
      message: match.label,
    };
  }, []);

  const clearPromo = useCallback(() => {
    setPromoCode(null);
  }, []);

  const promo = useMemo<PromoResult | null>(() => {
    if (!promoCode) return null;
    const match = PROMO_CODES[promoCode];
    if (!match) return null;
    return {
      valid: true,
      code: promoCode,
      discountPercent: match.discountPercent,
      message: match.label,
    };
  }, [promoCode]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotalLakoin = useMemo(
    () => items.reduce((sum, item) => sum + item.unitLakoin * item.quantity, 0),
    [items],
  );

  const discountLakoin = useMemo(() => {
    if (!promo) return 0;
    return Math.round((subtotalLakoin * promo.discountPercent) / 100);
  }, [subtotalLakoin, promo]);

  const totalLakoin = Math.max(0, subtotalLakoin - discountLakoin);
  const totalUah = lakoinToUah(totalLakoin);

  const savingsLakoin = useMemo(() => {
    const catalogDiscount = items.reduce((sum, item) => {
      if (item.originalLakoin && item.originalLakoin > item.unitLakoin) {
        return sum + (item.originalLakoin - item.unitLakoin) * item.quantity;
      }
      return sum;
    }, 0);
    return catalogDiscount + discountLakoin;
  }, [items, discountLakoin]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      promoCode,
      promo,
      pulseKey,
      itemCount,
      totalItems: itemCount,
      subtotalLakoin,
      discountLakoin,
      totalLakoin,
      totalUah,
      savingsLakoin,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyPromo,
      clearPromo,
    }),
    [
      items,
      promoCode,
      promo,
      pulseKey,
      itemCount,
      subtotalLakoin,
      discountLakoin,
      totalLakoin,
      totalUah,
      savingsLakoin,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyPromo,
      clearPromo,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
