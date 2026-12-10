import { defineRouting } from 'next-intl/routing';

export const locales = ['fr', 'en', 'ko'] as const;
export const defaultLocale = 'fr';

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Every URL carries its locale: /fr, /en, /ko (no ambiguous un-prefixed URL).
  localePrefix: 'always',
});
