'use client';

import { requestQuoteToken } from '@/service/api/quote.api';
import { useCallback, useEffect, useRef, useState } from 'react';

const READY_DELAY_MS = 3000;
const DEFAULT_LIFETIME_MS = 7200 * 1000;

type TokenState = {
  token: string | null;
  ready: boolean;
  failed: boolean;
  version: number;
};

type Waiter = (token: string | null) => void;

export function useFormToken() {
  const [state, setState] = useState<TokenState>({
    token: null,
    ready: false,
    failed: false,
    version: 0,
  });
  const current = useRef<{
    token: string | null;
    ready: boolean;
    failed: boolean;
  }>({
    token: null,
    ready: false,
    failed: false,
  });
  const waiters = useRef<Waiter[]>([]);

  const flush = useCallback((token: string | null) => {
    const pending = waiters.current;
    waiters.current = [];
    pending.forEach((resolve) => resolve(token));
  }, []);

  useEffect(() => {
    let active = true;
    const timers: ReturnType<typeof setTimeout>[] = [];

    requestQuoteToken().then((result) => {
      if (!active) return;

      if (!result.ok || typeof result.data?.token !== 'string') {
        current.current = { token: null, ready: false, failed: true };
        setState((previous) => ({ ...previous, failed: true }));
        flush(null);
        return;
      }

      const { token, expiresAt } = result.data;
      current.current = { token, ready: false, failed: false };
      setState((previous) => ({ ...previous, token, failed: false }));

      timers.push(
        setTimeout(() => {
          current.current = { token, ready: true, failed: false };
          setState((previous) => ({ ...previous, ready: true }));
          flush(token);
        }, READY_DELAY_MS),
      );

      const remaining = Date.parse(expiresAt) - Date.now();
      const lifetime = Number.isFinite(remaining)
        ? Math.max(remaining, READY_DELAY_MS)
        : DEFAULT_LIFETIME_MS;

      timers.push(
        setTimeout(() => {
          current.current = { token: null, ready: false, failed: false };
          setState((previous) => ({
            token: null,
            ready: false,
            failed: false,
            version: previous.version + 1,
          }));
        }, lifetime),
      );
    });

    return () => {
      active = false;
      timers.forEach(clearTimeout);
    };
  }, [state.version, flush]);

  const renew = useCallback(() => {
    current.current = { token: null, ready: false, failed: false };
    setState((previous) => ({
      token: null,
      ready: false,
      failed: false,
      version: previous.version + 1,
    }));
  }, []);

  const waitForToken = useCallback(
    () =>
      new Promise<string | null>((resolve) => {
        if (current.current.ready || current.current.failed) {
          resolve(current.current.token);
          return;
        }
        waiters.current.push(resolve);
      }),
    [],
  );

  return {
    ready: state.ready,
    failed: state.failed,
    renew,
    waitForToken,
  };
}
