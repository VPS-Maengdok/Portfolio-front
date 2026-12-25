import { getProjectKind } from '@/app/utils/project/kind';
import Badge from '@/component/ui/badge';
import PlainText from '@/component/ui/plainText';
import { Link } from '@/i18n/navigation';
import { ProjectCard, ProjectCardI18n } from '@/types/api/project.type';
import { TranslateFn } from '@/types/i18n/translate.type';
import { normalizeSkills } from './skill.normalizer';
import { normalizeTechnologies } from './technology.normalizer';
import { normalizeTranslations } from './translation.normalizer';

export const normalizeProject = (
  project: ProjectCard,
  t: TranslateFn,
  className: string,
  isLinkable = false,
  isMobileScreen = false,
  headingLevel: 'h2' | 'h3' = 'h3',
) => {
  const Title = headingLevel;
  const Subtitle = headingLevel === 'h2' ? 'h3' : 'h4';
  const getProjectType = (project: ProjectCard) => {
    const kind = getProjectKind(project);
    return kind === 'work'
      ? t('misc.projectType.workProject')
      : kind === 'school'
      ? t('misc.projectType.schoolProject')
      : t('misc.projectType.sideProject');
  };

  return (
    <div className={`${className}-container`}>
      {normalizeTranslations<ProjectCardI18n>(project.i18n).map((i18n) => {
        const shortDescription =
          'shortDescription' in i18n ? i18n.shortDescription : undefined;
        const cvDescription =
          'cvDescription' in i18n ? i18n.cvDescription : undefined;

        return (
          <div
            key={`${className}-${project.id}-${i18n.locale}`}
            className={`${className}-content`}
            data-project-id={project.id}
            style={isLinkable ? { position: 'relative' } : undefined}
          >
            <div className={`${className}-header`}>
              <div className={`${className}-technology-container`}>
                {project?.technology &&
                  project.technology.length > 0 &&
                  normalizeTechnologies(
                    project.technology,
                    `${className}-technology-list`,
                  )}
                <p>
                  {!isMobileScreen && (
                    <>
                      <span>/</span>
                      {getProjectType(project)}
                      <span>/</span>
                    </>
                  )}
                </p>
              </div>
              {'hasCaseStudy' in project && project.hasCaseStudy && (
                <Badge tone="highlight" className="w-fit">
                  {t('projectDetails.caseStudy')}
                </Badge>
              )}
              <Title className="card-title">
                {isLinkable ? (
                  <Link
                    href={`/projects/${encodeURIComponent(i18n.slug || String(project.id))}`}
                    className="card-stretched-link"
                  >
                    {i18n.label}
                  </Link>
                ) : (
                  i18n.label
                )}
              </Title>
            </div>
  
            {shortDescription && (
              <PlainText
                text={shortDescription}
                className={`${className}-description flex flex-col gap-2`}
              />
            )}

            {cvDescription && (
              <PlainText
                text={cvDescription}
                className={`${className}-description flex flex-col gap-2`}
              />
            )}
  
            {!cvDescription && !shortDescription && (
              <div className={`${className}-description`} />
            )}
  
            {project?.skill && project.skill.length > 0 && (
              <div className={`${className}-skill-block`}>
                <Subtitle className="card-subtitle">{t('common.skills')}</Subtitle>
                {normalizeSkills(project.skill, `${className}-skill`)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
