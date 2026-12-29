import type { Viewport } from 'next';
import { cookies } from 'next/headers';
import { preload } from 'react-dom';
import { getLocale } from 'next-intl/server';
import { parseThemePreference, THEME_COLORS, THEME_COOKIE } from '@/lib/theme';
import './globals.css';
import './a11y.css';

export async function generateViewport(): Promise<Viewport> {
  const preference = parseThemePreference(
    (await cookies()).get(THEME_COOKIE)?.value,
  );

  return {
    colorScheme: preference === 'system' ? 'dark light' : preference,
    themeColor:
      preference === 'system'
        ? [
            { media: '(prefers-color-scheme: dark)', color: THEME_COLORS.dark },
            { media: '(prefers-color-scheme: light)', color: THEME_COLORS.light },
          ]
        : THEME_COLORS[preference],
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [locale, cookieStore] = await Promise.all([getLocale(), cookies()]);
  const preference = parseThemePreference(
    cookieStore.get(THEME_COOKIE)?.value,
  );

  if (locale === 'ko') {
    preload('/fonts/noto-serif-kr/noto-serif-kr-latin-wght-normal.woff2', {
      as: 'font',
      type: 'font/woff2',
      crossOrigin: 'anonymous',
    });
  } else {
    preload('/fonts/pretendard/PretendardVariable.subset.91.woff2', {
      as: 'font',
      type: 'font/woff2',
      crossOrigin: 'anonymous',
    });

    preload('/fonts/cormorant-garamond/cormorant-garamond-latin-wght-normal.woff2', {
      as: 'font',
      type: 'font/woff2',
      crossOrigin: 'anonymous',
    });
  }

  return (
    <html lang={locale} data-theme={preference} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
