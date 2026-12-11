import { routing } from '@/i18n/routing';
import { hasLocale } from 'next-intl';
import { Project, ProjectI18n } from '@/types/api/project.type';
import { getProjects } from './api/project.api';

const i18nOf = (project: Project): ProjectI18n[] =>
  Array.isArray(project.i18n) ? project.i18n : [project.i18n];

export function slugOf(project: Project): string {
  return i18nOf(project).find((i18n) => i18n?.slug)?.slug ?? String(project.id);
}

export function decodeSlug(raw: string): string | null {
  try {
    return decodeURIComponent(raw);
  } catch {
    return null;
  }
}

const matches = (project: Project, slug: string) =>
  String(project.id) === slug ||
  i18nOf(project).some((i18n) => i18n?.slug === slug);

export type ResolvedProject =
  | { status: 'ok'; project: Project; canonicalSlug: string }
  | { status: 'not-found' }
  | { status: 'error' };

export async function resolveProject(
  slug: string,
  locale: string,
): Promise<ResolvedProject> {
  if (!hasLocale(routing.locales, locale)) {
    return { status: 'not-found' };
  }

  const results = await Promise.all(
    routing.locales.map(async (candidate) => ({
      locale: candidate,
      result: await getProjects(candidate),
    })),
  );

  const current = results.find((entry) => entry.locale === locale);
  if (!current || current.result.error !== null) {
    return { status: 'error' };
  }

  let found = current.result.data.find((project) => matches(project, slug));

  if (!found) {
    for (const entry of results) {
      if (entry.locale === locale || entry.result.error !== null) continue;
      const match = entry.result.data.find((project) => matches(project, slug));
      if (match) {
        found = current.result.data.find((project) => project.id === match.id);
        break;
      }
    }
  }

  if (found) {
    return { status: 'ok', project: found, canonicalSlug: slugOf(found) };
  }

  const hasFailedLocale = results.some((entry) => entry.result.error !== null);
  return hasFailedLocale ? { status: 'error' } : { status: 'not-found' };
}
