import { useCallback, useEffect, useRef, useState } from 'react';
import type { ServerStatusState } from '@/types';

const STATUS_ENDPOINT = 'https://laconio.me/api/server-status';
const DEFAULT_IP = 'play.laconio.me';
const DEFAULT_VERSION = '1.19.4';
const DEFAULT_MAX = 200;
const FETCH_TIMEOUT_MS = 4000;

export interface UseServerStatusResult extends ServerStatusState {
  refresh: () => void;
}

export function useServerStatus(pollIntervalMs = 30000): UseServerStatusResult {
  const [state, setState] = useState<ServerStatusState>({
    online: 0,
    max: DEFAULT_MAX,
    isLive: false,
    isOffline: false,
    version: DEFAULT_VERSION,
    ip: DEFAULT_IP,
    loading: true,
  });

  const mountedRef = useRef(true);

  const fetchStatus = useCallback(async () => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
      const response = await fetch(STATUS_ENDPOINT, {
        method: 'GET',
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = (await response.json()) as {
        online?: unknown;
        max?: unknown;
      };

      const online =
        typeof data.online === 'number' && Number.isFinite(data.online)
          ? Math.max(0, Math.floor(data.online))
          : 0;
      const max =
        typeof data.max === 'number' && Number.isFinite(data.max) && data.max > 0
          ? Math.floor(data.max)
          : DEFAULT_MAX;

      if (!mountedRef.current) return;

      setState({
        online,
        max,
        isLive: true,
        isOffline: false,
        version: DEFAULT_VERSION,
        ip: DEFAULT_IP,
        loading: false,
      });
    } catch {
      if (!mountedRef.current) return;

      setState((prev) => ({
        ...prev,
        online: prev.isLive ? prev.online : 0,
        max: prev.max || DEFAULT_MAX,
        isLive: false,
        isOffline: true,
        version: DEFAULT_VERSION,
        ip: DEFAULT_IP,
        loading: false,
      }));
    } finally {
      window.clearTimeout(timeoutId);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    void fetchStatus();

    if (pollIntervalMs <= 0) {
      return () => {
        mountedRef.current = false;
      };
    }

    const intervalId = window.setInterval(() => {
      void fetchStatus();
    }, pollIntervalMs);

    return () => {
      mountedRef.current = false;
      window.clearInterval(intervalId);
    };
  }, [fetchStatus, pollIntervalMs]);

  return {
    ...state,
    refresh: () => {
      void fetchStatus();
    },
  };
}
