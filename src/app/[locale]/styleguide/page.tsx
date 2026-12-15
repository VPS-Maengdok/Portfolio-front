import Styleguide from '@/component/layout/styleguide';
import { isStyleguideEnabled } from '@/lib/env';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  if (!isStyleguideEnabled()) notFound();
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('styleguide'), robots: { index: false, follow: false } };
}

export default async function StyleguidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  if (!isStyleguideEnabled()) notFound();
  const { locale } = await params;
  return <Styleguide locale={locale} />;
}
