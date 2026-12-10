import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { openGraphLocale, SITE_URL } from '@/lib/seo';
import { searchLink } from '@/service/api/link.api';
import ClientLayout from '../clientLayout';
import '../a11y.css';
import '../globals.css';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t('title');
  const description = t('description');

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: '%s | Axel Baldocchi' },
    description,
    openGraph: {
      title,
      description,
      type: 'profile',
      siteName: 'Axel Baldocchi',
      locale: openGraphLocale(locale),
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
    icons: {
      icon: [
        { url: '/favicon.ico' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
      ],
      apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
  };
}

const buildPersonJsonLd = (jobTitle: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Axel Baldocchi',
  alternateName: 'Maengdok',
  jobTitle,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Paris',
    addressCountry: 'FR',
  },
  url: SITE_URL,
  sameAs: [
    'https://github.com/Maengdok',
    'https://www.linkedin.com/in/axel-baldocchi/',
  ],
  knowsAbout: [
    'Symfony',
    'PHP',
    'NestJS',
    'TypeScript',
    'React',
    'Next.js',
    'Docker',
    'PostgreSQL',
  ],
  knowsLanguage: ['fr', 'en', 'ko'],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const [github, linkedin, a11y, meta] = await Promise.all([
    searchLink('Github', locale),
    searchLink('Linkedin', locale),
    getTranslations({ locale, namespace: 'a11y' }),
    getTranslations({ locale, namespace: 'meta' }),
  ]);
  const personJsonLd = buildPersonJsonLd(meta('jobTitle'));

  return (
    <html lang={locale}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <a className="skip-link" href="#main">
          {a11y('skipToContent')}
        </a>
        <NextIntlClientProvider>
          <ClientLayout links={{ github: github.data, linkedin: linkedin.data }}>
            {children}
          </ClientLayout>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
