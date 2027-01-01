import Quote from '@/component/layout/quote';
import type { QuoteMode } from '@/component/layout/quote/wizard';
import { localizedAlternates } from '@/lib/seo';
import { getServiceOptions } from '@/service/api/serviceOption.api';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    title: t('quoteTitle'),
    description: t('quoteDescription'),
    alternates: localizedAlternates(locale, '/quote'),
  };
}

const modeOf = (value: string | string[] | undefined): QuoteMode | null => {
  const type = Array.isArray(value) ? value[0] : value;
  if (type === 'estimate') return 'detailed';
  if (type === 'question') return 'question';
  return null;
};

export default async function QuotePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const { locale } = await params;
  const { type } = await searchParams;
  const mode = modeOf(type);
  const options =
    mode === 'detailed' ? (await getServiceOptions(locale)).data : null;

  return <Quote locale={locale} mode={mode} options={options} />;
}
