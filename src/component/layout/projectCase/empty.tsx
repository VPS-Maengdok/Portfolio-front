import { getTranslations } from 'next-intl/server';

type ProjectsEmptyProps = {
  locale: string;
  headingLevel?: 2 | 3;
};

export default async function ProjectsEmpty({
  locale,
  headingLevel = 3,
}: ProjectsEmptyProps) {
  const Heading = `h${headingLevel}` as const;
  const t = await getTranslations({ locale, namespace: 'projects' });

  return (
    <div className="flex max-w-prose flex-col gap-2">
      <Heading className="font-display text-heading-3">{t('emptyTitle')}</Heading>
      <p className="text-fg-muted">{t('emptyText')}</p>
    </div>
  );
}
