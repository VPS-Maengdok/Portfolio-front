import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import TextLink from '@/component/ui/textLink';
import { ProjectCv, ProjectCvI18n } from '@/types/api/project.type';
import { getTranslations } from 'next-intl/server';
import ResumeSection from './section';

type ResumeProjectsProps = {
  locale: string;
  items: ProjectCv[];
  summaries?: Record<number, string>;
};

export default async function ResumeProjects({
  locale,
  items,
  summaries = {},
}: ResumeProjectsProps) {
  const t = await getTranslations({ locale, namespace: 'resume' });

  const entries = items.flatMap((project) => {
    const i18n = normalizeTranslations<ProjectCvI18n>(project.i18n)[0];
    return i18n?.label ? [{ project, i18n }] : [];
  });

  if (entries.length === 0) return null;

  return (
    <ResumeSection id="featured" title={t('featured')} splittable>
      <ol>
        {entries.map(({ project, i18n }) => {
          const year = project.creationDate?.slice(0, 4);
          const href = `/projects/${encodeURIComponent(i18n.slug || String(project.id))}`;
          const summary = summaries[project.id];

          return (
            <li
              key={project.id}
              className="border-t border-border py-4 last:border-b print:break-inside-avoid"
            >
              <h3 className="font-sans text-[length:var(--text-body)] font-normal leading-[1.7]">
                <TextLink href={href}>
                  <span className="font-display text-[1.35rem] font-medium leading-normal">
                    {i18n.label}
                  </span>
                </TextLink>
                {year ? (
                  <span className="text-fg-muted">{` · ${year}`}</span>
                ) : null}
              </h3>
              {summary ? (
                <p className="mt-[0.3rem] text-fg-muted">{summary}</p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </ResumeSection>
  );
}
