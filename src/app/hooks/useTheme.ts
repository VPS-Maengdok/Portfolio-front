'use client';

import { useCallback, useSyncExternalStore } from 'react';
import {
  parseTheme,
  THEME_COOKIE,
  THEME_MAX_AGE,
  type Theme,
  type ThemePreference,
} from '@/lib/theme';

const LIGHT_QUERY = '(prefers-color-scheme: light)';

const subscribe = (notify: () => void) => {
  const media = window.matchMedia(LIGHT_QUERY);
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  media.addEventListener('change', notify);

  return () => {
    observer.disconnect();
    media.removeEventListener('change', notify);
  };
};

const readPreference = (): ThemePreference =>
  parseTheme(document.documentElement.dataset.theme) ?? 'system';

const getResolved = (): Theme => {
  const preference = readPreference();
  if (preference !== 'system') return preference;
  return window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark';
};

export function useTheme() {
  const preference = useSyncExternalStore<ThemePreference>(
    subscribe,
    readPreference,
    () => 'system',
  );
  const theme = useSyncExternalStore<Theme>(subscribe, getResolved, () => 'dark');

  const setTheme = useCallback((next: ThemePreference) => {
    const root = document.documentElement;
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    if (next === 'system') {
      delete root.dataset.theme;
      document.cookie = `${THEME_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
      return;
    }
    root.dataset.theme = next;
    document.cookie = `${THEME_COOKIE}=${next}; Path=/; Max-Age=${THEME_MAX_AGE}; SameSite=Lax${secure}`;
  }, []);

  return { preference, theme, setTheme };
}
