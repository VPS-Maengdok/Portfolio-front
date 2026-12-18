import { Link } from '@/i18n/navigation';
import { Project, ProjectI18n } from '@/types/api/project.type';
import { TranslateFn } from '@/types/i18n/translate.type';
import { normalizeSkills } from './skill.normalizer';
import { normalizeTechnologies } from './technology.normalizer';
import { normalizeTranslations } from './translation.normalizer';

export const normalizeProject = (
  project: Project,
  t: TranslateFn,
  className: string,
  isLinkable = false,
  isMobileScreen = false,
  headingLevel: 'h2' | 'h3' = 'h3',
) => {
  const Title = headingLevel;
  const Subtitle = headingLevel === 'h2' ? 'h3' : 'h4';
  const getProjectType = (project: Project) => {
    return project?.company?.id
      ? t('misc.projectType.workProject')
      : project?.school?.id
      ? t('misc.projectType.schoolProject')
      : t('misc.projectType.sideProject');
  };

  return (
    <div className={`${className}-container`}>
      {normalizeTranslations<ProjectI18n>(project.i18n).map((i18n) => (
        <div
          key={`${className}-${project.id}-${i18n.locale.id}`}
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

          {i18n?.shortDescription && (
            <div
              className={`${className}-description`}
              dangerouslySetInnerHTML={{ __html: i18n.shortDescription }}
            />
          )}

          {i18n?.cvDescription && (
            <div
              className={`${className}-description`}
              dangerouslySetInnerHTML={{ __html: i18n.cvDescription }}
            />
          )}

          {!i18n.cvDescription && !i18n.shortDescription && (
            <div className={`${className}-description`} />
          )}

          {project?.skill && project.skill.length > 0 && (
            <div className={`${className}-skill-block`}>
              <Subtitle className="card-subtitle">{t('common.skills')}</Subtitle>
              {normalizeSkills(project.skill, `${className}-skill`)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
