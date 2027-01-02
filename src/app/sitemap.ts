import { routing } from '@/i18n/routing';
import { pathFor, SITE_URL } from '@/lib/seo';
import { getProjects } from '@/service/api/project.api';
import { slugOf } from '@/service/projectSlug';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

const STATIC_PATHS = ['/', '/projects', '/services', '/resume', '/quote', '/legal-notice', '/privacy'];

const absolute = (path: string) => `${SITE_URL}${path}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = STATIC_PATHS.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: absolute(pathFor(locale, path)),
      lastModified: now,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, absolute(pathFor(l, path))]),
        ),
      },
    })),
  );

  const lists = await Promise.all(
    routing.locales.map(async (locale) => ({
      locale,
      projects: (await getProjects(locale)).data ?? [],
    })),
  );

  const urlsById = new Map<number, Record<string, string>>();
  for (const { locale, projects } of lists) {
    for (const project of projects) {
      const urls = urlsById.get(project.id) ?? {};
      urls[locale] = absolute(
        pathFor(locale, `/projects/${encodeURIComponent(slugOf(project))}`),
      );
      urlsById.set(project.id, urls);
    }
  }

  const projectPages: MetadataRoute.Sitemap = [...urlsById.values()].flatMap(
    (languages) =>
      Object.values(languages).map((url) => ({
        url,
        lastModified: now,
        alternates: { languages },
      })),
  );

  return [...pages, ...projectPages];
}
