import RetryButton from '@/component/ui/retryButton';
import { getTranslations } from 'next-intl/server';

type ProjectsUnavailableProps = {
  locale: string;
  headingLevel?: 2 | 3;
};

export default async function ProjectsUnavailable({
  locale,
  headingLevel = 3,
}: ProjectsUnavailableProps) {
  const Heading = `h${headingLevel}` as const;
  const unavailable = await getTranslations({
    locale,
    namespace: 'home.unavailable',
  });

  return (
    <div
      role="status"
      className="flex max-w-prose flex-col items-start gap-3 border border-border border-l-4 border-l-accent bg-surface-raised p-6"
    >
      <Heading className="font-display text-heading-3">
        {unavailable('title')}
      </Heading>
      <p>{unavailable('text')}</p>
      <p className="text-fg-muted">{unavailable('status')}</p>
      <RetryButton label={unavailable('retry')} />
    </div>
  );
}
