export type RouteName = 'home' | 'catalog' | 'product' | 'cart' | 'faq' | 'rules';

export type RoutePath =
  | '/'
  | '/catalog'
  | `/catalog?${string}`
  | `/product/${string}`
  | '/cart'
  | '/faq'
  | '/rules'
  | `/#${string}`;

export interface ParsedRoute {
  pathname: string;
  name: RouteName;
  slug?: string;
  query: Record<string, string>;
  hash?: string;
  fullPath: string;
}

export type ToastTone = 'success' | 'info' | 'warning' | 'error';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: ToastTone;
  durationMs?: number;
}
