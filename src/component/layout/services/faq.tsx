import Container from '@/component/ui/container';
import Faq from '@/component/ui/faq';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import { getTranslations } from 'next-intl/server';

const FAQ_KEYS = ['1', '2', '3', '4', '5', '6'] as const;

export default async function ServicesFaq({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'services' });
  const nav = await getTranslations({ locale, namespace: 'shell.nav' });

  return (
    <section
      aria-labelledby="services-faq-title"
      className="relative overflow-hidden bg-surface py-16 md:py-24"
    >
      <Container className="relative flex flex-col gap-10">
        <SectionHeading
          id="services-faq-title" titleClassName={SECTION_TITLE_CLASS}
          eyebrow={`04 – ${nav('services')}`}
        >
          {t('faqTitle')}
        </SectionHeading>
        <Faq
          openFirst
          className="steps-five:max-w-[calc((100%-4rem)/2)]"
          items={FAQ_KEYS.map((key) => ({
            id: key,
            question: t(`faq.q${key}`),
            answer: t(`faq.a${key}`),
          }))}
        />
      </Container>
    </section>
  );
}
