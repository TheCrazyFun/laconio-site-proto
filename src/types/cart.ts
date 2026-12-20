export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  title: string;
  image: string;
  tint: string;
  planId: string;
  planLabel: string;
  termId: string;
  termLabel: string;
  unitLakoin: number;
  originalLakoin?: number;
  deliveryLabel: string;
  quantity: number;
}

export type AddToCartInput = Omit<CartItem, 'key' | 'quantity'> & {
  key?: string;
  quantity?: number;
};

export interface PromoResult {
  valid: boolean;
  code: string;
  discountPercent: number;
  message: string;
}
