import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { openGraphLocale, SITE_URL } from '@/lib/seo';
import { searchLink } from '@/service/api/link.api';
import Shell from '@/component/layout/shell';
import CreatureSprite from '@/component/ui/creatureSprite';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const brand = (await getTranslations({ locale, namespace: 'shell.brand' }))('name');
  const title = t('title');
  const description = t('description');

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${brand}` },
    description,
    openGraph: {
      title,
      description,
      type: 'profile',
      siteName: brand,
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

  const [github, linkedin, meta] = await Promise.all([
    searchLink('Github', locale),
    searchLink('Linkedin', locale),
    getTranslations({ locale, namespace: 'meta' }),
  ]);
  const personJsonLd = buildPersonJsonLd(meta('jobTitle'));
  const year = new Date().getUTCFullYear();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <CreatureSprite />
      <NextIntlClientProvider>
        <Shell
          links={{ github: github.data, linkedin: linkedin.data }}
          year={year}
        >
          {children}
        </Shell>
      </NextIntlClientProvider>
    </>
  );
}
