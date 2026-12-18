import { defineRouting } from 'next-intl/routing';

export const locales = ['fr', 'en', 'ko'] as const;
export const defaultLocale = 'fr';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'always',
  localeCookie: false,
});
