import { getProjectKind } from '@/app/utils/project/kind';
import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import Badge from '@/component/ui/badge';
import Button from '@/component/ui/button';
import Container from '@/component/ui/container';
import SectionHeading from '@/component/ui/sectionHeading';
import TextLink from '@/component/ui/textLink';
import Watermark from '@/component/ui/watermark';
import { ProjectList } from '@/types/api/project.type';
import { getTranslations } from 'next-intl/server';

type FeaturedProjectsProps = {
  locale: string;
  projects: ProjectList[] | null;
};

const FEATURED_COUNT = 3;

export default async function FeaturedProjects({
  locale,
  projects,
}: FeaturedProjectsProps) {
  const t = await getTranslations({ locale, namespace: 'home.projects' });
  const misc = await getTranslations({ locale, namespace: 'misc.projectType' });
  const nav = await getTranslations({ locale, namespace: 'shell.nav' });
  const unavailable = await getTranslations({
    locale,
    namespace: 'home.unavailable',
  });

  const featured = [...(projects ?? [])]
    .sort((a, b) => {
      const first = a.creationDate ?? '';
      const second = b.creationDate ?? '';
      return second > first ? 1 : second < first ? -1 : 0;
    })
    .slice(0, FEATURED_COUNT);

  return (
    <section
      aria-labelledby="home-projects-title"
      className="relative overflow-hidden bg-surface py-16 md:py-24"
    >
      <Watermark glyph={t('watermark')} />
      <Container className="relative flex flex-col gap-10">
        <SectionHeading
          id="home-projects-title"
          eyebrow={nav('projects')}
          lead={projects ? t('lead') : undefined}
        >
          {t('title')}
        </SectionHeading>
        {projects === null ? (
          <div
            role="status"
            className="flex max-w-prose flex-col items-start gap-3 border border-border border-l-4 border-l-accent bg-surface-raised p-6"
          >
            <h3 className="font-display text-heading-3">{unavailable('title')}</h3>
            <p>{unavailable('text')}</p>
            <p className="text-fg-muted">{unavailable('status')}</p>
            <Button href="/" variant="secondary">
              {unavailable('retry')}
            </Button>
          </div>
        ) : featured.length === 0 ? (
          <div className="flex max-w-prose flex-col gap-2">
            <h3 className="font-display text-heading-3">{t('emptyTitle')}</h3>
            <p className="text-fg-muted">{t('emptyText')}</p>
          </div>
        ) : (
          <>
            <ol>
              {featured.map((project, index) => {
                const i18n = normalizeTranslations(project.i18n)[0];
                const projectKind = getProjectKind(project);
                const kind =
                  projectKind === 'work'
                    ? misc('workProject')
                    : projectKind === 'school'
                      ? misc('schoolProject')
                      : misc('sideProject');
                const year = project.creationDate?.slice(0, 4);
                const tags = project.tag.flatMap((tag) =>
                  normalizeTranslations(tag.i18n).map((tagI18n) => ({
                    id: `${tag.id}-${tagI18n.locale}`,
                    label: tagI18n.label,
                  })),
                );
                const href = `/projects/${encodeURIComponent(i18n?.slug || String(project.id))}`;

                return (
                  <li
                    key={project.id}
                    className="grid gap-4 border-t border-border py-10 md:grid-cols-[5rem_1fr] md:gap-12"
                  >
                    <span
                      aria-hidden="true"
                      className="font-display text-heading-1 leading-none text-accent"
                    >
                      {`0${index + 1}`}
                    </span>
                    <div className="flex flex-col gap-3">
                      <p className="text-eyebrow font-medium uppercase tracking-label text-support">
                        {[kind, year].filter(Boolean).join(' · ')}
                      </p>
                      <h3 className="font-display text-heading-2">{i18n?.label}</h3>
                      {i18n?.shortDescription ? (
                        <p className="max-w-prose whitespace-pre-line text-fg-muted">
                          {i18n.shortDescription}
                        </p>
                      ) : null}
                      {tags.length > 0 ? (
                        <ul aria-label={t('tagsLabel')} className="flex flex-wrap gap-2">
                          {tags.map((tag) => (
                            <li key={tag.id}>
                              <Badge tone="highlight">{tag.label}</Badge>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      <p>
                        <TextLink href={href}>{t('view')}</TextLink>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p>
              <TextLink href="/projects">{t('viewAll')}</TextLink>
            </p>
          </>
        )}
      </Container>
    </section>
  );
}
