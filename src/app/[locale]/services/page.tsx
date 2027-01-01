import Services from '@/component/layout/services';
import { localizedAlternates } from '@/lib/seo';
import { getServiceOffers } from '@/service/api/serviceOffer.api';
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
    title: t('services'),
    description: t('servicesDescription'),
    alternates: localizedAlternates(locale, '/services'),
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [offers, options] = await Promise.all([
    getServiceOffers(locale),
    getServiceOptions(locale),
  ]);

  return (
    <Services locale={locale} offers={offers.data} options={options.data} />
  );
}
