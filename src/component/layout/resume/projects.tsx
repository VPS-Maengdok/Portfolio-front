import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import TextLink from '@/component/ui/textLink';
import { ProjectCv, ProjectCvI18n } from '@/types/api/project.type';
import { getTranslations } from 'next-intl/server';
import ResumeSection from './section';

type ResumeProjectsProps = {
  locale: string;
  items: ProjectCv[];
};

export default async function ResumeProjects({
  locale,
  items,
}: ResumeProjectsProps) {
  const t = await getTranslations({ locale, namespace: 'resume' });

  const entries = items.flatMap((project) => {
    const i18n = normalizeTranslations<ProjectCvI18n>(project.i18n)[0];
    return i18n?.label ? [{ project, i18n }] : [];
  });

  if (entries.length === 0) return null;

  return (
    <ResumeSection id="featured" title={t('featured')}>
      <ol>
        {entries.map(({ project, i18n }) => {
          const year = project.creationDate?.slice(0, 4);
          const href = `/projects/${encodeURIComponent(i18n.slug || String(project.id))}`;

          return (
            <li
              key={project.id}
              className="flex flex-col gap-2 border-t border-border py-4 last:border-b"
            >
              <h3 className="font-display text-heading-3">
                {i18n.label}
                {year ? (
                  <span className="font-sans text-fg-muted">{` · ${year}`}</span>
                ) : null}
              </h3>
              {i18n.cvDescription ? (
                <p className="max-w-prose whitespace-pre-line text-fg-muted">
                  {i18n.cvDescription}
                </p>
              ) : null}
              <p>
                <TextLink href={href}>{t('viewProject')}</TextLink>
              </p>
            </li>
          );
        })}
      </ol>
    </ResumeSection>
  );
}
