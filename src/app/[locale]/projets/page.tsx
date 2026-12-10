import ProjectList from '@/component/layout/projectList';
import { getProjects } from '@/service/api/project.api';
import { setRequestLocale } from 'next-intl/server';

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
