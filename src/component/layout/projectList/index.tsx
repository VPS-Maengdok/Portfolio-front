import ProjectCaseItem from '@/component/layout/projectCase';
import ProjectsEmpty from '@/component/layout/projectCase/empty';
import ProjectsUnavailable from '@/component/layout/projectCase/unavailable';
import Container from '@/component/ui/container';
import SectionHeading from '@/component/ui/sectionHeading';
import Watermark from '@/component/ui/watermark';
import { ProjectList as ProjectListItem } from '@/types/api/project.type';
import { getTranslations } from 'next-intl/server';

type ProjectListProps = {
  locale: string;
  projects: ProjectListItem[] | null;
};

const TITLE_CLASS =
  'max-w-[20ch] text-[length:clamp(2rem,4.5vw,3.2rem)] leading-[1.1] [&:lang(ko)]:leading-[1.3]';

export default async function ProjectList({
  locale,
  projects,
}: ProjectListProps) {
  const t = await getTranslations({ locale, namespace: 'projects' });

  return (
    <section
      aria-labelledby="projects-title"
      className="relative overflow-hidden bg-surface py-16 md:py-24"
    >
      <Watermark glyph={t('watermark')} />
      <Container className="relative flex flex-col gap-10">
        <SectionHeading
          id="projects-title"
          level={1}
          eyebrow={t('eyebrow')}
          lead={t('pageLead')}
          titleClassName={TITLE_CLASS}
        >
          {t('pageTitle')}
        </SectionHeading>
        {projects === null ? (
          <ProjectsUnavailable locale={locale} headingLevel={2} />
        ) : projects.length === 0 ? (
          <ProjectsEmpty locale={locale} headingLevel={2} />
        ) : (
          <ol>
            {projects.map((project, index) => (
              <ProjectCaseItem
                key={project.id}
                locale={locale}
                project={project}
                index={index}
                detailed
              />
            ))}
          </ol>
        )}
      </Container>
    </section>
  );
}
