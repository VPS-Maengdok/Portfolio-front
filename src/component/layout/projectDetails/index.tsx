'use client';

import { getProjectKind } from '@/app/utils/project/kind';
import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { normalizeTitle } from '@/app/utils/normalizer/title.normalizer';
import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import Badge from '@/component/ui/badge';
import Icon,{ IconName } from '@/component/ui/icon';
import PlainText from '@/component/ui/plainText';
import RetryButton from '@/component/ui/retryButton';
import { useI18n } from '@/i18n/i18nContext';
import { Link as LocaleLink } from '@/i18n/navigation';
import { Country } from '@/types/api/country.type';
import { Link, LinkI18n } from '@/types/api/link.type';
import { ProjectDetails as ProjectDetailsData, ProjectDetailsI18n } from '@/types/api/project.type';
import { Skill, SkillI18n } from '@/types/api/skill.type';
import { StatusI18n } from '@/types/api/status.type';
import { Tag, TagI18n } from '@/types/api/tag.type';
import { Technology } from '@/types/api/technology.type';
import { useEffect, useRef, useState } from 'react';
import CaseStudy from './caseStudy';
import './style.css';

type ProjectDetailsProps = {
  project: ProjectDetailsData | null;
  hasError?: boolean;
};

type UrlHolder = {
  url?: string | null;
  repositoryUrl?: string | null;
};

const getCountryLabel = (country: Country | null): string =>
  normalizeTranslations(country?.i18n)[0]?.label ?? '';

export default function ProjectDetails({
  project: data,
  hasError,
}: ProjectDetailsProps) {
  const { t } = useI18n();
  const cardRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [data]);

  const projectI18n: ProjectDetailsI18n | null = !data
    ? null
    : Array.isArray(data.i18n)
    ? data.i18n[0] ?? null
    : data.i18n;

  if (hasError || !data || !projectI18n) {
    return (
      <div className="project-details-container">
        <LocaleLink
          href="/projects"
          className="return"
          aria-label={t('a11y.back')}
        >
          <Icon
            name="ArrowLeftIcon"
            className="icon arrow-return"
            size={24}
            fill="var(--highlight)"
          />
        </LocaleLink>
        <div className="project-details is-loading">
          <h1>{normalizeTitle(t, 'projects.title')}</h1>
          <p role={hasError ? 'alert' : undefined}>
            {t(hasError ? 'projectDetails.error' : 'projectDetails.empty')}
          </p>
          {hasError ? <RetryButton label={t('home.unavailable.retry')} /> : null}
        </div>
      </div>
    );
  }

  const statusI18n: StatusI18n | null = data.status
    ? Array.isArray(data.status.i18n)
      ? data.status.i18n[0] ?? null
      : data.status.i18n
    : null;

  const company = data.isCompanyVisible === false ? null : data.company;
  const school = data.isSchoolVisible === false ? null : data.school;
  const isCompanyHidden = data.isCompanyVisible === false;
  const isSchoolHidden = data.isSchoolVisible === false;
  const kind = getProjectKind(data);
  const type =
    kind === 'work'
      ? t('misc.projectType.workProject')
      : kind === 'school'
      ? t('misc.projectType.schoolProject')
      : t('misc.projectType.sideProject');

  const getLinkHref = (link: UrlHolder): string | undefined => {
    return safeHref(link.url) ?? safeHref(link.repositoryUrl);
  };

  const flatSkill =
    data.skill?.flatMap((skill: Skill) =>
      normalizeTranslations<SkillI18n>(skill.i18n).map((skillI18n) => ({
        ...skillI18n,
        skillId: skill.id,
      })),
    ) ?? [];

  return (
    <div className="project-details-container">
      <LocaleLink href="/projects" className="return" aria-label={t('a11y.back')}>
        <Icon
          name="ArrowLeftIcon"
          className="icon arrow-return"
          size={24}
          fill="var(--highlight)"
        />
      </LocaleLink>
      <div className="project-details">
        <div
          ref={cardRef}
          className={`details ${visible ? 'is-visible' : ''}`}
          style={{ transitionDelay: visible ? '80ms' : '0ms' }}
        >
          <div className="project-tag-container">
            <p>
              <span>/</span>
              {type}
              <span>/</span>
            </p>
            {data.caseStudy && (
              <Badge tone="highlight">{t('projects.caseStudyBadge')}</Badge>
            )}
            {data.tag?.flatMap((tag: Tag) =>
              normalizeTranslations<TagI18n>(tag.i18n).map((tagI18n) => (
                <div
                  key={`${tag.id}-${tagI18n.locale}`}
                  className="project-tag"
                >
                  <p>{tagI18n.label}</p>
                </div>
              )),
            )}
          </div>
          <div className="project-technology-container">
            {data.technology?.map((technology: Technology) => (
              <div key={technology.id} className="project-technology">
                <Icon
                  name={technology.icon as IconName}
                  className={`icon ${technology.icon}`}
                />
                <p>{technology.label}</p>
              </div>
            ))}
          </div>

          <div className="project-title-status-container">
            <h1>
              {projectI18n.label}
              {data.status && statusI18n && (
                <sup
                  key={`${data.status.id}-${statusI18n.locale}`}
                  className="project-status"
                >
                  {statusI18n.label}
                </sup>
              )}
            </h1>
          </div>
          <div className="project-company-school-container">
            {(company || school || isCompanyHidden || isSchoolHidden) && (
              <div className="project-company-school">
                {isCompanyHidden && (
                  <p>
                    <span>@</span>
                    {projectI18n.companySector
                      ? `${t('misc.organisation.hiddenCompany')} (${projectI18n.companySector})`
                      : t('misc.organisation.hiddenCompany')}
                  </p>
                )}
                {company && (
                  <p>
                    <span>@</span>
                    {getLinkHref(company) ? (
                      <a
                        href={getLinkHref(company)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {company.label}
                      </a>
                    ) : (
                      company.label
                    )}
                    <span> | </span>
                    {company.city}, {getCountryLabel(company.country)}
                  </p>
                )}

                {isSchoolHidden && (
                  <p>
                    <span>@</span>
                    {t('misc.organisation.hiddenSchool')}
                  </p>
                )}
                {school && (
                  <p>
                    <span>@</span>
                    {school.label}
                    <span>|</span> {getCountryLabel(school.country)}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="project-description-container">
            <PlainText
              text={projectI18n.description}
              className="project-description flex flex-col gap-4"
            />
          </div>
          <CaseStudy caseStudy={data.caseStudy ?? null} />
          <div className="project-skills-container">
            <h2>{t('common.skills')}</h2>
            <div className="project-skills">
              {flatSkill.map(
                (skillI18n: SkillI18n & { skillId: number }, index: number) => (
                  <div
                    key={`${skillI18n.skillId}-${skillI18n.locale}`}
                    className="project-skill"
                  >
                    <p>
                      {skillI18n.label}
                      {index < flatSkill.length - 1 && <span>|</span>}
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="project-link-container">
            {data.link?.flatMap((link: Link) =>
              normalizeTranslations<LinkI18n>(link.i18n).map((linkI18n) => (
                <a
                  key={`${link.id}-${linkI18n.locale}`}
                  className="project-link"
                  href={getLinkHref(link)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon
                    name={link.icon as IconName}
                    className={`icon ${link.icon}`}
                  />
                  {linkI18n.label}
                </a>
              )),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
