import LocaleAlternates from '@/component/ui/localeAlternates';
import ProjectDetails from '@/component/layout/projectDetails';
import ProjectNeighbors from '@/component/layout/projectNeighbors';
import { redirect } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { hasLocale } from 'next-intl';
import { LocaleType } from '@/types/i18n/locale.type';
import { getProject } from '@/service/api/project.api';
import { decodeSlug, resolveProject } from '@/service/projectSlug';
import { openGraphLocale, pathFor, truncateDescription } from '@/lib/seo';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug: rawSlug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const slug = decodeSlug(rawSlug);
  if (slug === null) return {};

  const resolved = await resolveProject(slug, locale);
  if (resolved.status !== 'ok') return {};

  const i18n = Array.isArray(resolved.project.i18n)
    ? resolved.project.i18n[0]
    : resolved.project.i18n;

  const detail = await getProject(resolved.project.id, locale);
  const slugs = new Map(
    (detail.data?.alternates ?? []).flatMap((alternate) =>
      alternate.slug ? [[alternate.locale, alternate.slug] as const] : [],
    ),
  );
  const hasEveryLocale = routing.locales.every((candidate) =>
    slugs.has(candidate),
  );
  const urlFor = (candidate: string) =>
    pathFor(
      candidate,
      `/projects/${encodeURIComponent(slugs.get(candidate as LocaleType) ?? '')}`,
    );

  const detailI18n = Array.isArray(detail.data?.i18n)
    ? detail.data.i18n[0]
    : detail.data?.i18n;
  const rawDescription = detailI18n?.shortDescription;
  const description = rawDescription ? truncateDescription(rawDescription) : undefined;
  const brand = (await getTranslations({ locale, namespace: 'shell.brand' }))('name');

  return {
    title: i18n?.label,
    ...(description ? { description } : {}),
    openGraph: {
      title: `${i18n?.label} | ${brand}`,
      ...(description ? { description } : {}),
      type: 'website',
      siteName: brand,
      locale: openGraphLocale(locale),
    },
    twitter: {
      card: 'summary',
      title: `${i18n?.label} | ${brand}`,
      ...(description ? { description } : {}),
    },
    alternates: {
      canonical: pathFor(
        locale,
        `/projects/${encodeURIComponent(resolved.canonicalSlug)}`,
      ),
      ...(hasEveryLocale
        ? {
            languages: {
              ...Object.fromEntries(
                routing.locales.map((candidate) => [candidate, urlFor(candidate)]),
              ),
              'x-default': urlFor(routing.defaultLocale),
            },
          }
        : {}),
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug: rawSlug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const slug = decodeSlug(rawSlug);

  if (slug === null) {
    notFound();
  }

  const resolved = await resolveProject(slug, locale);

  if (resolved.status === 'not-found') {
    notFound();
  }

  if (resolved.status === 'error') {
    return <ProjectDetails project={null} hasError />;
  }

  if (resolved.canonicalSlug !== slug) {
    redirect({
      href: `/projects/${encodeURIComponent(resolved.canonicalSlug)}`,
      locale: locale as LocaleType,
    });
  }

  const detail = await getProject(resolved.project.id, locale);

  const localePaths = Object.fromEntries(
    (detail.data?.alternates ?? []).flatMap((alternate) =>
      alternate.slug
        ? [[alternate.locale, `/projects/${encodeURIComponent(alternate.slug)}`]]
        : [],
    ),
  );

  return (
    <>
      <LocaleAlternates paths={localePaths} />
      <ProjectDetails project={detail.data} hasError={detail.error !== null} />
      <ProjectNeighbors locale={locale} projectId={resolved.project.id} />
    </>
  );
}
