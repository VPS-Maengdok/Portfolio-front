import RetryButton from '@/component/ui/retryButton';
import { getTranslations } from 'next-intl/server';

type ProjectsUnavailableProps = {
  locale: string;
};

export default async function ProjectsUnavailable({
  locale,
}: ProjectsUnavailableProps) {
  const unavailable = await getTranslations({
    locale,
    namespace: 'home.unavailable',
  });

  return (
    <div
      role="status"
      className="flex max-w-prose flex-col items-start gap-3 border border-border border-l-4 border-l-accent bg-surface-raised p-6"
    >
      <h3 className="font-display text-heading-3">{unavailable('title')}</h3>
      <p>{unavailable('text')}</p>
      <p className="text-fg-muted">{unavailable('status')}</p>
      <RetryButton label={unavailable('retry')} />
    </div>
  );
}
