import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ParsedRoute, RouteName } from '@/types';

interface NavigateOptions {
  replace?: boolean;
  preserveScroll?: boolean;
}

interface RouterContextValue {
  route: ParsedRoute;
  pathname: string;
  slug?: string;
  query: Record<string, string>;
  navigate: (to: string, options?: NavigateOptions) => void;
  setQueryParams: (
    updates: Record<string, string | null | undefined>,
    options?: { replace?: boolean },
  ) => void;
  isActive: (path: string) => boolean;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const KNOWN_ROUTES = new Set(['/', '/catalog', '/cart', '/faq', '/rules']);

function resolveRouteName(pathname: string): { name: RouteName; slug?: string } {
  if (pathname === '/' || pathname === '') return { name: 'home' };
  if (pathname === '/catalog') return { name: 'catalog' };
  if (pathname === '/cart') return { name: 'cart' };
  if (pathname === '/faq') return { name: 'faq' };
  if (pathname === '/rules') return { name: 'rules' };
  if (pathname.startsWith('/product/')) {
    const rawSlug = pathname.slice('/product/'.length).split('/')[0] ?? '';
    const slug = decodeURIComponent(rawSlug);
    if (slug) return { name: 'product', slug };
  }
  return { name: 'home' };
}

export function parseRouteString(rawInput: string): ParsedRoute {
  let cleaned = rawInput.trim();
  if (cleaned.startsWith('#')) {
    cleaned = cleaned.slice(1);
  }
  if (!cleaned) {
    cleaned = '/';
  }

  // Handle pure anchor links like "#how-it-works" -> "/#how-it-works"
  if (!cleaned.startsWith('/')) {
    if (cleaned.startsWith('?')) {
      cleaned = `/${cleaned}`;
    } else {
      cleaned = `/#${cleaned}`;
    }
  }

  let hash: string | undefined;
  let beforeHash = cleaned;
  const hashIndex = cleaned.indexOf('#');
  if (hashIndex !== -1) {
    hash = cleaned.slice(hashIndex + 1) || undefined;
    beforeHash = cleaned.slice(0, hashIndex) || '/';
  }

  let pathname = beforeHash;
  const query: Record<string, string> = {};
  const queryIndex = beforeHash.indexOf('?');
  if (queryIndex !== -1) {
    pathname = beforeHash.slice(0, queryIndex) || '/';
    const searchParams = new URLSearchParams(beforeHash.slice(queryIndex + 1));
    searchParams.forEach((val, key) => {
      query[key] = val;
    });
  }

  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }

  const { name, slug } = resolveRouteName(pathname);
  const queryString = new URLSearchParams(query).toString();
  const fullPath = `${pathname}${queryString ? `?${queryString}` : ''}${hash ? `#${hash}` : ''}`;

  return {
    pathname,
    name,
    slug,
    query,
    hash,
    fullPath,
  };
}

function readCurrentLocation(): ParsedRoute {
  if (typeof window === 'undefined') {
    return parseRouteString('/');
  }

  const rawHash = window.location.hash;
  if (rawHash && rawHash.startsWith('#/')) {
    return parseRouteString(rawHash);
  }

  // Support direct path access (e.g. /catalog?q=pro) if no hash route is present
  const locPath = window.location.pathname || '/';
  if (
    KNOWN_ROUTES.has(locPath) ||
    locPath.startsWith('/product/') ||
    window.location.search
  ) {
    const combined = `${locPath}${window.location.search}${rawHash || ''}`;
    return parseRouteString(combined);
  }

  if (rawHash && rawHash.length > 1) {
    return parseRouteString(`/${rawHash}`);
  }

  return parseRouteString('/');
}

function scrollToAnchorOrTop(hash?: string, preserveScroll?: boolean) {
  if (preserveScroll) return;
  if (hash) {
    const scrollAttempt = (triesLeft: number) => {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (triesLeft > 0) {
        window.requestAnimationFrame(() => scrollAttempt(triesLeft - 1));
      }
    };
    window.requestAnimationFrame(() => scrollAttempt(8));
    return;
  }

  window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<ParsedRoute>(readCurrentLocation);

  useEffect(() => {
    const syncFromWindow = () => {
      const parsed = readCurrentLocation();
      setRoute(parsed);
      if (parsed.hash) {
        scrollToAnchorOrTop(parsed.hash, false);
      }
    };

    window.addEventListener('hashchange', syncFromWindow);
    window.addEventListener('popstate', syncFromWindow);
    return () => {
      window.removeEventListener('hashchange', syncFromWindow);
      window.removeEventListener('popstate', syncFromWindow);
    };
  }, []);

  const navigate = useCallback((to: string, options?: NavigateOptions) => {
    if (/^https?:\/\//i.test(to)) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }

    const parsed = parseRouteString(to);
    const nextHash = `#${parsed.fullPath}`;

    try {
      if (options?.replace) {
        window.history.replaceState(null, '', nextHash);
      } else if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
    } catch {
      if (options?.replace) {
        window.location.replace(nextHash);
      } else if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
    }

    setRoute(parsed);
    scrollToAnchorOrTop(parsed.hash, options?.preserveScroll);
  }, []);

  const setQueryParams = useCallback(
    (
      updates: Record<string, string | null | undefined>,
      options?: { replace?: boolean },
    ) => {
      const merged = new URLSearchParams(route.query);
      Object.entries(updates).forEach(([key, val]) => {
        if (val === null || val === undefined || val === '') {
          merged.delete(key);
        } else {
          merged.set(key, val);
        }
      });

      const qs = merged.toString();
      const target = `${route.pathname}${qs ? `?${qs}` : ''}`;
      navigate(target, { replace: options?.replace ?? true, preserveScroll: true });
    },
    [route.pathname, route.query, navigate],
  );

  const isActive = useCallback(
    (path: string): boolean => {
      if (path === '/') return route.pathname === '/';
      return route.pathname === path || route.pathname.startsWith(`${path}/`);
    },
    [route.pathname],
  );

  const value = useMemo<RouterContextValue>(
    () => ({
      route,
      pathname: route.pathname,
      slug: route.slug,
      query: route.query,
      navigate,
      setQueryParams,
      isActive,
    }),
    [route, navigate, setQueryParams, isActive],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}
