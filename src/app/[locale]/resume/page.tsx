import Resume from '@/component/layout/resume';
import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { getFirstCurriculum } from '@/service/api/curriculum.api';
import { searchLink } from '@/service/api/link.api';
import { getProjects } from '@/service/api/project.api';
import { Link } from '@/types/api/link.type';
import { localizedAlternates } from '@/lib/seo';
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
    title: t('resume'),
    alternates: localizedAlternates(locale, '/resume'),
  };
}

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const [result, projects] = await Promise.all([
    getFirstCurriculum(locale),
    getProjects(locale),
  ]);

  let links: Link[] = (result.data?.link ?? []).filter((link) =>
    safeHref(link.url),
  );
  if (result.data && links.length === 0) {
    const found = await Promise.all([
      searchLink('Github', locale),
      searchLink('Linkedin', locale),
    ]);
    links = found.flatMap((item) =>
      item.data && safeHref(item.data.url) ? [item.data] : [],
    );
  }

  const summaries: Record<number, string> = {};
  for (const project of projects.data ?? []) {
    const i18n = Array.isArray(project.i18n) ? project.i18n[0] : project.i18n;
    const text = i18n && 'shortDescription' in i18n ? i18n.shortDescription : null;
    if (text) summaries[project.id] = text;
  }

  return (
    <Resume
      locale={locale}
      curriculum={result.data}
      links={links}
      summaries={summaries}
      errorKey={result.error === null ? null : result.key}
    />
  );
}
