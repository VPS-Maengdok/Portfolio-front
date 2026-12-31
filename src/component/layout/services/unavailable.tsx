import RetryButton from '@/component/ui/retryButton';
import { getTranslations } from 'next-intl/server';

export default async function ServicesUnavailable({
  locale,
}: {
  locale: string;
}) {
  const t = await getTranslations({
    locale,
    namespace: 'services.unavailable',
  });

  return (
    <div
      role="status"
      className="flex max-w-prose flex-col items-start gap-3 border border-border border-l-4 border-l-accent bg-surface-raised p-6"
    >
      <h3 className="font-display text-heading-3">{t('title')}</h3>
      <p>{t('text')}</p>
      <p className="text-fg-muted">{t('status')}</p>
      <RetryButton label={t('retry')} />
    </div>
  );
}
