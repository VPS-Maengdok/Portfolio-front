import ProjectCaseItem from '@/component/layout/projectCase';
import ProjectsEmpty from '@/component/layout/projectCase/empty';
import ProjectsUnavailable from '@/component/layout/projectCase/unavailable';
import Container from '@/component/ui/container';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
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
  const nav = await getTranslations({ locale, namespace: 'shell.nav' });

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
          id="home-projects-title" titleClassName={SECTION_TITLE_CLASS}
          eyebrow={`03 – ${nav('projects')}`}
          lead={projects ? t('lead') : undefined}
        >
          {t('title')}
        </SectionHeading>
        {projects === null ? (
          <ProjectsUnavailable locale={locale} />
        ) : featured.length === 0 ? (
          <ProjectsEmpty locale={locale} />
        ) : (
          <>
            <ol>
              {featured.map((project, index) => (
                <ProjectCaseItem
                  key={project.id}
                  locale={locale}
                  project={project}
                  index={index}
                />
              ))}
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
