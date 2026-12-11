import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';

export const SITE_URL = 'https://maengdok.fr';

const OG_LOCALE: Record<string, string> = {
  fr: 'fr_FR',
  en: 'en_US',
  ko: 'ko_KR',
};

export const pathFor = (locale: string, path: string) =>
  `/${locale}${path === '/' ? '' : path}`;

export function localizedAlternates(
  locale: string,
  path: string,
): NonNullable<Metadata['alternates']> {
  return {
    canonical: pathFor(locale, path),
    languages: {
      ...Object.fromEntries(
        routing.locales.map((l) => [l, pathFor(l, path)]),
      ),
      'x-default': pathFor(routing.defaultLocale, path),
    },
  };
}

export const openGraphLocale = (locale: string) => OG_LOCALE[locale];
