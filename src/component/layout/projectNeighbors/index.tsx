import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import Container from '@/component/ui/container';
import Rule from '@/component/ui/rule';
import { Link } from '@/i18n/navigation';
import { getProjects } from '@/service/api/project.api';
import { slugOf } from '@/service/projectSlug';
import { ProjectList } from '@/types/api/project.type';
import { getTranslations } from 'next-intl/server';

type ProjectNeighborsProps = {
  locale: string;
  projectId: number;
};

const labelOf = (project: ProjectList): string =>
  normalizeTranslations(project.i18n)[0]?.label ?? '';

const hrefOf = (project: ProjectList): string =>
  `/projects/${encodeURIComponent(slugOf(project))}`;

const linkClasses =
  'group flex flex-col gap-1 border-t-2 border-highlight pt-4 no-underline';

export default async function ProjectNeighbors({
  locale,
  projectId,
}: ProjectNeighborsProps) {
  const result = await getProjects(locale);
  if (result.error !== null) return null;

  const projects = result.data;
  const index = projects.findIndex((project) => project.id === projectId);
  if (index === -1) return null;

  const newer = projects[index - 1];
  const older = projects[index + 1];
  if (!newer && !older) return null;

  const t = await getTranslations({ locale, namespace: 'projectNeighbors' });

  return (
    <>
      <Rule />
      <section className="relative">
        <Container className="py-12 md:py-16">
          <nav
            aria-label={t('title')}
            className="grid items-start gap-6 md:grid-cols-2"
          >
            {newer ? (
              <Link href={hrefOf(newer)} rel="prev" className={linkClasses}>
                <small className="text-fg-muted">
                  <span aria-hidden="true">{'← '}</span>
                  {t('previous')}
                </small>
                <span className="font-display text-heading-3 group-hover:underline group-hover:decoration-highlight group-hover:underline-offset-4">
                  {labelOf(newer)}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" className="hidden md:block" />
            )}
            {older ? (
              <Link
                href={hrefOf(older)}
                rel="next"
                className={`${linkClasses} md:text-right`}
              >
                <small className="text-fg-muted">
                  {t('next')}
                  <span aria-hidden="true">{' →'}</span>
                </small>
                <span className="font-display text-heading-3 group-hover:underline group-hover:decoration-highlight group-hover:underline-offset-4">
                  {labelOf(older)}
                </span>
              </Link>
            ) : null}
          </nav>
        </Container>
      </section>
    </>
  );
}
