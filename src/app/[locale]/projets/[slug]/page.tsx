import ProjectDetails from '@/component/layout/projectDetails';
import { redirect } from '@/i18n/navigation';
import { LocaleType } from '@/types/i18n/locale.type';
import { getProject } from '@/service/api/project.api';
import { resolveProject } from '@/service/projectSlug';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug: rawSlug } = await params;
  setRequestLocale(locale);
  const slug = decodeURIComponent(rawSlug);

  const resolved = await resolveProject(slug, locale);

  if (resolved.status === 'not-found') {
    notFound();
  }

  if (resolved.status === 'error') {
    return <ProjectDetails project={null} hasError />;
  }

  if (resolved.canonicalSlug !== slug) {
    redirect({
      href: `/projets/${encodeURIComponent(resolved.canonicalSlug)}`,
      locale: locale as LocaleType,
    });
  }

  const detail = await getProject(resolved.project.id, locale);

  return <ProjectDetails project={detail.data} hasError={detail.error !== null} />;
}
