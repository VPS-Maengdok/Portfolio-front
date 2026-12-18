'use client';

import { useCallback, useSyncExternalStore } from 'react';
import {
  DEFAULT_THEME_PREFERENCE,
  parseThemePreference,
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
  parseThemePreference(document.documentElement.dataset.theme);

const getResolved = (): Theme => {
  const preference = readPreference();
  if (preference !== 'system') return preference;
  return window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark';
};

export function useTheme() {
  const preference = useSyncExternalStore<ThemePreference>(
    subscribe,
    readPreference,
    () => DEFAULT_THEME_PREFERENCE,
  );
  const theme = useSyncExternalStore<Theme>(subscribe, getResolved, () => 'dark');

  const setTheme = useCallback((next: ThemePreference) => {
    const root = document.documentElement;
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    root.dataset.theme = next;
    document.cookie = `${THEME_COOKIE}=${next}; Path=/; Max-Age=${THEME_MAX_AGE}; SameSite=Lax${secure}`;
  }, []);

  return { preference, theme, setTheme };
}
