import Resume from '@/component/layout/resume';
import { getFirstCurriculum } from '@/service/api/curriculum.api';
import { localizedAlternates } from '@/lib/seo';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    title: t('cv'),
    alternates: localizedAlternates(locale, '/cv'),
  };
}

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const result = await getFirstCurriculum(locale);

  return <Resume curriculum={result.data} hasError={result.error !== null} />;
}
