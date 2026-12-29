'use client';

import { getProjectKind } from '@/app/utils/project/kind';
import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { normalizeTitle } from '@/app/utils/normalizer/title.normalizer';
import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import Badge from '@/component/ui/badge';
import { buttonClasses } from '@/component/ui/button';
import Chips from '@/component/layout/resume/chips';
import PlainText from '@/component/ui/plainText';
import RetryButton from '@/component/ui/retryButton';
import TextLink from '@/component/ui/textLink';
import { useI18n } from '@/i18n/i18nContext';
import { Country } from '@/types/api/country.type';
import { Link, LinkI18n } from '@/types/api/link.type';
import { ProjectDetails as ProjectDetailsData, ProjectDetailsI18n } from '@/types/api/project.type';
import { Skill, SkillI18n } from '@/types/api/skill.type';
import { StatusI18n } from '@/types/api/status.type';
import { Tag, TagI18n } from '@/types/api/tag.type';
import { Technology } from '@/types/api/technology.type';
import { useEffect, useRef, useState } from 'react';
import CaseStudy from './caseStudy';
import Gallery from './gallery';
import PillList from './pillList';
import './style.css';

type ProjectDetailsProps = {
  project: ProjectDetailsData | null;
  hasError?: boolean;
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
        <p className="return">
          <TextLink href="/projects">
            <span aria-hidden="true">{'← '}</span>
            {t('projectDetails.back')}
          </TextLink>
        </p>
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

  const organisationLabel = (organisation: {
    label: string | null;
    country: Country | null;
  }): string =>
    [organisation.label, getCountryLabel(organisation.country)]
      .filter(Boolean)
      .join(', ');

  const organisations = [
    isCompanyHidden
      ? projectI18n.companySector
        ? `${t('misc.organisation.hiddenCompany')} (${projectI18n.companySector})`
        : t('misc.organisation.hiddenCompany')
      : company
        ? organisationLabel(company)
        : null,
    isSchoolHidden
      ? t('misc.organisation.hiddenSchool')
      : school
        ? organisationLabel(school)
        : null,
  ];

  const eyebrow = [
    type,
    ...organisations,
    data.creationDate?.slice(0, 4),
    statusI18n?.label,
  ]
    .filter(Boolean)
    .join(' · ');

  const links =
    data.link?.flatMap((link: Link) => {
      const label = normalizeTranslations<LinkI18n>(link.i18n)[0]?.label;
      const primaryHref = link.isProject ? safeHref(link.url) : undefined;
      const href =
        primaryHref ?? safeHref(link.url) ?? safeHref(link.repositoryUrl);
      return label && href
        ? [{ id: link.id, label, href, primary: primaryHref !== undefined }]
        : [];
    }) ?? [];

  const tags =
    data.tag?.flatMap((tag: Tag) =>
      normalizeTranslations<TagI18n>(tag.i18n).flatMap((tagI18n) =>
        tagI18n.label
          ? [{ id: `${tag.id}-${tagI18n.locale}`, label: tagI18n.label }]
          : [],
      ),
    ) ?? [];

  const technologies =
    data.technology?.flatMap((technology: Technology) =>
      technology.label
        ? [
            {
              id: String(technology.id),
              label: technology.label,
              icon: technology.icon,
            },
          ]
        : [],
    ) ?? [];

  const skills =
    data.skill?.flatMap((skill: Skill) =>
      normalizeTranslations<SkillI18n>(skill.i18n).flatMap((skillI18n) =>
        skillI18n.label
          ? [{ id: `${skill.id}-${skillI18n.locale}`, label: skillI18n.label }]
          : [],
      ),
    ) ?? [];

  return (
    <div className="project-details-container">
      <p className="return">
        <TextLink href="/projects">
          <span aria-hidden="true">{'← '}</span>
          {t('projectDetails.back')}
        </TextLink>
      </p>
      <div className="project-details">
        <div
          ref={cardRef}
          className={`details ${visible ? 'is-visible' : ''}`}
          style={{ transitionDelay: visible ? '80ms' : '0ms' }}
        >
          <p className="mb-3 text-eyebrow font-medium uppercase tracking-label text-highlight">
            {eyebrow}
            {data.isExample && (
              <Badge
                tone="highlight"
                className="ml-2 border-dashed align-middle"
              >
                {t('projectDetails.example')}
              </Badge>
            )}
            {data.caseStudy && (
              <Badge tone="highlight" className="ml-2 align-middle">
                {t('projects.caseStudyBadge')}
              </Badge>
            )}
          </p>
          <div className="project-title-status-container">
            <h1>
              {projectI18n.label}
            </h1>
          </div>
          {projectI18n.shortDescription?.trim() ? (
            <p className="mb-4 max-w-prose whitespace-pre-line text-lead text-fg-muted">
              {projectI18n.shortDescription.trim()}
            </p>
          ) : null}
          <PillList items={tags} />
          <Chips label={t('projectDetails.technologies')} items={technologies} />
          <PillList items={skills} label={t('common.skills')} dashed />
          {links.length > 0 ? (
            <div
              aria-label={t('projectDetails.links')}
              role="group"
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              {links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses(link.primary ? 'primary' : 'secondary')}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
          <Gallery title={t('projectDetails.gallery')} pictures={data.picture} />
          {projectI18n.description?.trim() ? (
            <section
              aria-labelledby="project-description-title"
              className="project-description-container"
            >
              <h2
                id="project-description-title"
                className="mb-6 font-display text-heading-2"
              >
                {t('projectDetails.description')}
              </h2>
              <PlainText
                text={projectI18n.description}
                className="project-description flex flex-col gap-4"
              />
            </section>
          ) : null}
          <CaseStudy caseStudy={data.caseStudy ?? null} />
        </div>
      </div>
    </div>
  );
}
