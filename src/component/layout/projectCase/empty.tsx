import { getTranslations } from 'next-intl/server';

type ProjectsEmptyProps = {
  locale: string;
};

export default async function ProjectsEmpty({ locale }: ProjectsEmptyProps) {
  const t = await getTranslations({ locale, namespace: 'projects' });

  return (
    <div className="flex max-w-prose flex-col gap-2">
      <h3 className="font-display text-heading-3">{t('emptyTitle')}</h3>
      <p className="text-fg-muted">{t('emptyText')}</p>
    </div>
  );
}
