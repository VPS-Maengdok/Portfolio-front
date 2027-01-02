import LegalNotice from '@/component/layout/legalNotice';
import { localizedAlternates } from '@/lib/seo';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legalNotice' });
  return {
    title: t('title'),
    description: t('intro'),
    alternates: localizedAlternates(locale, '/legal-notice'),
  };
}

export default async function LegalNoticePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return <LegalNotice locale={locale} />;
}
