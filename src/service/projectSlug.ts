import { routing } from '@/i18n/routing';
import { Project, ProjectI18n } from '@/types/api/project.type';
import { getProjects } from './api/project.api';

const i18nOf = (project: Project): ProjectI18n[] =>
  Array.isArray(project.i18n) ? project.i18n : [project.i18n];

/** Slug used in URLs; falls back to the numeric id when the API has none. */
export function slugOf(project: Project): string {
  return i18nOf(project).find((i18n) => i18n?.slug)?.slug ?? String(project.id);
}

const matches = (project: Project, slug: string) =>
  String(project.id) === slug ||
  i18nOf(project).some((i18n) => i18n?.slug === slug);

export type ResolvedProject =
  | { status: 'ok'; project: Project; canonicalSlug: string }
  | { status: 'not-found' }
  | { status: 'error' };

/**
 * Finds a project from the URL slug. Slugs are localized, so a slug from
 * another locale (after a language switch) is mapped to the current locale's
 * canonical slug through the project id.
 */
export async function resolveProject(
  slug: string,
  locale: string,
): Promise<ResolvedProject> {
  const list = await getProjects(locale);
  if (list.error !== null) {
    return { status: 'error' };
  }

  let found = list.data.find((project) => matches(project, slug));

  if (!found) {
    for (const other of routing.locales) {
      if (other === locale) continue;
      const otherList = await getProjects(other);
      const match = otherList.data?.find((project) => matches(project, slug));
      if (match) {
        found = list.data.find((project) => project.id === match.id);
        break;
      }
    }
  }

  return found
    ? { status: 'ok', project: found, canonicalSlug: slugOf(found) }
    : { status: 'not-found' };
}
