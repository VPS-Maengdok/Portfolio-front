'use client';

import { getProjectKind } from '@/app/utils/project/kind';
import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { normalizeTitle } from '@/app/utils/normalizer/title.normalizer';
import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import Badge from '@/component/ui/badge';
import { buttonClasses } from '@/component/ui/button';
import Container from '@/component/ui/container';
import Rule from '@/component/ui/rule';
import Watermark from '@/component/ui/watermark';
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
import CaseStudy from './caseStudy';
import Gallery from './gallery';
import PillList from './pillList';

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
  const projectI18n: ProjectDetailsI18n | null = !data
    ? null
    : Array.isArray(data.i18n)
    ? data.i18n[0] ?? null
    : data.i18n;

  if (hasError || !data || !projectI18n) {
    return (
      <Container className="flex flex-col gap-6 py-10 md:py-14">
        <p>
          <TextLink href="/projects">
            <span aria-hidden="true">{'← '}</span>
            {t('projectDetails.back')}
          </TextLink>
        </p>
        <div className="flex flex-col items-start gap-4">
          <h1 className="font-display text-heading-1">
            {normalizeTitle(t, 'projects.title')}
          </h1>
          <p role={hasError ? 'alert' : undefined}>
            {t(hasError ? 'projectDetails.error' : 'projectDetails.empty')}
          </p>
          {hasError ? <RetryButton label={t('home.unavailable.retry')} /> : null}
        </div>
      </Container>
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
    <div className="relative overflow-hidden">
      <Watermark glyph={t('projectDetails.watermark')} />
      <Container className="relative flex flex-col gap-6 pb-12 pt-10 md:pb-16 md:pt-14">
        <p>
          <TextLink href="/projects">
            <span aria-hidden="true">{'← '}</span>
            {t('projectDetails.back')}
          </TextLink>
        </p>
        <header className="flex flex-col">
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
          <h1 className="mb-[1.2rem] mt-[0.4rem] break-words font-display text-[length:clamp(2.4rem,6vw,4.6rem)] font-medium leading-[1.1] [&:lang(ko)]:leading-[1.3]">
            {projectI18n.label}
          </h1>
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
        </header>
      </Container>
      <Gallery title={t('projectDetails.gallery')} pictures={data.picture} />
      {projectI18n.description?.trim() ? (
        <>
          <Rule />
          <section aria-labelledby="project-description-title" className="relative">
            <Container className="py-12 md:py-16">
              <h2
                id="project-description-title"
                className="mb-6 font-display text-heading-2"
              >
                {t('projectDetails.description')}
              </h2>
              <PlainText
                text={projectI18n.description}
                className="flex max-w-prose flex-col gap-4 text-fg-muted"
              />
            </Container>
          </section>
        </>
      ) : null}
      <CaseStudy caseStudy={data.caseStudy ?? null} />
    </div>
  );
}
