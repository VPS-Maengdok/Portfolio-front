import Button from '@/component/ui/button';
import Container from '@/component/ui/container';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import TextLink from '@/component/ui/textLink';
import { getTranslations } from 'next-intl/server';

export default async function ServicesCta({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'services' });

  return (
    <section
      aria-labelledby="services-cta-title"
      className="relative overflow-hidden py-16 md:py-24"
    >
      <Container className="relative flex flex-col gap-5">
        <h2
          id="services-cta-title"
          className={`font-display ${SECTION_TITLE_CLASS}`}
        >
          {t('ctaTitle')}
        </h2>
        <p className="m-0 max-w-[58ch] border-l-2 border-highlight pl-[0.8rem] text-[0.95rem] text-fg">
          {t('indicative')}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-[0.9rem]">
          <Button href="/quote?type=estimate">{t('ctaEstimate')}</Button>
          <TextLink
            href="/quote?type=question"
            className="inline-flex min-h-11 items-center"
          >
            {t('ctaQuestion')}
          </TextLink>
        </div>
      </Container>
    </section>
  );
}
