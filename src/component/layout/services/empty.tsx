import { getTranslations } from 'next-intl/server';

type ServicesEmptyProps = {
  locale: string;
  kind: 'offers' | 'options';
};

export default async function ServicesEmpty({
  locale,
  kind,
}: ServicesEmptyProps) {
  const t = await getTranslations({
    locale,
    namespace: `services.empty.${kind}`,
  });

  return (
    <div role="status" className="flex max-w-prose flex-col gap-2">
      <h3 className="font-display text-heading-3">{t('title')}</h3>
      <p className="m-0 text-fg-muted">{t('text')}</p>
    </div>
  );
}
