import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { getProjectKind } from '@/app/utils/project/kind';
import Chips from '@/component/layout/resume/chips';
import Badge from '@/component/ui/badge';
import PlainText from '@/component/ui/plainText';
import TextLink from '@/component/ui/textLink';
import { Link } from '@/i18n/navigation';
import { Country } from '@/types/api/country.type';
import { slugOf } from '@/service/projectSlug';
import { ProjectList } from '@/types/api/project.type';
import { getTranslations } from 'next-intl/server';

type ProjectCaseItemProps = {
  locale: string;
  project: ProjectList;
  index: number;
  detailed?: boolean;
};

const countryLabel = (country: Country | null): string =>
  normalizeTranslations(country?.i18n)[0]?.label ?? '';

const organisationLabel = (organisation: {
  label: string | null;
  country: Country | null;
}): string =>
  [organisation.label, countryLabel(organisation.country)]
    .filter(Boolean)
    .join(', ');

export default async function ProjectCaseItem({
  locale,
  project,
  index,
  detailed = false,
}: ProjectCaseItemProps) {
  const t = await getTranslations({ locale, namespace: 'projects' });
  const misc = await getTranslations({ locale, namespace: 'misc' });
  const details = await getTranslations({ locale, namespace: 'projectDetails' });

  const i18n = normalizeTranslations(project.i18n)[0];
  const projectKind = getProjectKind(project);
  const kind =
    projectKind === 'work'
      ? misc('projectType.workProject')
      : projectKind === 'school'
        ? misc('projectType.schoolProject')
        : misc('projectType.sideProject');
  const year = project.creationDate?.slice(0, 4);
  const status = normalizeTranslations(project.status?.i18n)[0]?.label;

  const company = project.isCompanyVisible === false ? null : project.company;
  const school = project.isSchoolVisible === false ? null : project.school;
  const sector = i18n && 'companySector' in i18n ? i18n.companySector : null;
  const organisations = [
    project.isCompanyVisible === false
      ? sector
        ? `${misc('organisation.hiddenCompany')} (${sector})`
        : misc('organisation.hiddenCompany')
      : company
        ? organisationLabel(company)
        : null,
    project.isSchoolVisible === false
      ? misc('organisation.hiddenSchool')
      : school
        ? organisationLabel(school)
        : null,
  ];

  const meta = (
    detailed ? [kind, ...organisations, year, status] : [kind, year]
  )
    .filter(Boolean)
    .join(' · ');

  const tags = project.tag.flatMap((tag) =>
    normalizeTranslations(tag.i18n).flatMap((tagI18n) =>
      tagI18n.label
        ? [{ id: `${tag.id}-${tagI18n.locale}`, label: tagI18n.label }]
        : [],
    ),
  );
  const technologies = project.technology.flatMap((technology) =>
    technology.label
      ? [{ id: String(technology.id), label: technology.label, icon: technology.icon }]
      : [],
  );
  const shortDescription =
    i18n && 'shortDescription' in i18n ? i18n.shortDescription : null;
  const slug = slugOf(project);
  const href = `/projects/${encodeURIComponent(slug)}`;
  const label = i18n?.label || slug;
  const Title = detailed ? 'h2' : 'h3';

  return (
    <li
      className={`grid gap-4 border-t border-border py-10 ${
        detailed
          ? 'grid-cols-[3rem_1fr] gap-x-6 min-[900px]:grid-cols-[5rem_1fr] min-[900px]:gap-x-12'
          : 'md:grid-cols-[5rem_1fr] md:gap-12'
      }`}
    >
      <span
        aria-hidden="true"
        className="font-display text-heading-1 font-medium leading-none text-accent"
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="flex flex-col gap-3">
        <p
          className={`text-eyebrow font-medium uppercase tracking-label ${
            detailed ? 'text-highlight' : 'text-support'
          }`}
        >
          {meta}
          {detailed && project.isExample ? (
            <Badge tone="highlight" className="ml-2 border-dashed align-middle">
              {details('example')}
            </Badge>
          ) : null}
          {detailed && project.hasCaseStudy ? (
            <Badge tone="highlight" className="ml-2 align-middle">
              {t('caseStudyBadge')}
            </Badge>
          ) : null}
        </p>
        <Title className="font-display text-heading-2">
          {detailed ? (
            <Link
              href={href}
              className="inline-flex min-h-11 items-center no-underline hover:underline hover:decoration-highlight hover:underline-offset-4"
            >
              {label}
            </Link>
          ) : (
            label
          )}
        </Title>
        <PlainText
          text={shortDescription}
          className="flex max-w-prose flex-col gap-3 text-fg-muted"
        />
        {tags.length > 0 ? (
          <ul aria-label={t('tagsLabel')} className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag.id}>
                <Badge tone="highlight">{tag.label}</Badge>
              </li>
            ))}
          </ul>
        ) : null}
        {detailed ? (
          <Chips label={details('technologies')} items={technologies} />
        ) : null}
        <p>
          <TextLink
            href={href}
            className={detailed ? 'inline-flex min-h-11 items-center' : ''}
            aria-label={
              detailed
                ? t(project.hasCaseStudy ? 'readLabel' : 'viewLabel', { title: label })
                : undefined
            }
          >
            {t(detailed && project.hasCaseStudy ? 'read' : 'view')}
          </TextLink>
        </p>
      </div>
    </li>
  );
}
