import Container from '@/component/ui/container';
import TextLink from '@/component/ui/textLink';
import { getTranslations } from 'next-intl/server';

export default async function NotFound() {
  const t = await getTranslations('errors.notFound');

  return (
    <Container size="prose" className="py-16">
      <h1>{t('title')}</h1>
      <p className="mt-4 text-fg-muted">{t('text')}</p>
      <p className="mt-6">
        <TextLink href="/">{t('goHome')}</TextLink>
      </p>
    </Container>
  );
}
