import Home from '@/component/layout/home';
import { localizedAlternates } from '@/lib/seo';
import { getFirstCurriculum } from '@/service/api/curriculum.api';
import { getProjects } from '@/service/api/project.api';
import { getServiceOffers } from '@/service/api/serviceOffer.api';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: localizedAlternates(locale, '/') };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [curriculum, projects, offers] = await Promise.all([
    getFirstCurriculum(locale),
    getProjects(locale),
    getServiceOffers(locale),
  ]);

  return (
    <Home
      locale={locale}
      curriculum={curriculum.data}
      projects={projects.data}
      offers={offers.data}
    />
  );
}
