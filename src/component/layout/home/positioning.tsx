import Container from '@/component/ui/container';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import TextLink from '@/component/ui/textLink';
import Watermark from '@/component/ui/watermark';
import { getTranslations } from 'next-intl/server';

export default async function Positioning({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.positioning' });

  return (
    <section
      aria-labelledby="home-positioning-title"
      className="relative overflow-hidden py-16 md:py-24"
    >
      <Watermark glyph={t('watermark')} />
      <Container className="relative flex flex-col gap-10">
        <SectionHeading id="home-positioning-title" titleClassName={SECTION_TITLE_CLASS} eyebrow={`02 – ${t('eyebrow')}`}>
          {t('title')}
        </SectionHeading>
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <article className="flex flex-col gap-4 border-t-2 border-highlight pt-4">
            <h3 className="mb-[0.2rem] font-display text-[1.9rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]">{t('employee.title')}</h3>
            <p className="text-fg-muted">{t('employee.text')}</p>
            <p>
              <TextLink href="/resume">{t('employee.link')}</TextLink>
            </p>
          </article>
          <article className="flex flex-col gap-4 border-t-2 border-highlight pt-4">
            <h3 className="mb-[0.2rem] font-display text-[1.9rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]">{t('freelance.title')}</h3>
            <p className="text-fg-muted">{t('freelance.text')}</p>
            <p>
              <TextLink href="/services">{t('freelance.link')}</TextLink>
            </p>
          </article>
        </div>
      </Container>
    </section>
  );
}
