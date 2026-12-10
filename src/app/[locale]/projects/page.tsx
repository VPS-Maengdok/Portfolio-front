import ProjectList from '@/component/layout/projectList';
import { getProjects } from '@/service/api/project.api';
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
    title: t('projects'),
    alternates: localizedAlternates(locale, '/projects'),
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const result = await getProjects(locale);

  return <ProjectList projects={result.data} hasError={result.error !== null} />;
}
