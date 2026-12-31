import Container from '@/component/ui/container';
import ProcessSteps from '@/component/ui/processSteps';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import { getTranslations } from 'next-intl/server';

const STEP_KEYS = [
  'scoping',
  'mockups',
  'development',
  'acceptance',
  'launch',
] as const;

export default async function Process({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'services' });
  const nav = await getTranslations({ locale, namespace: 'shell.nav' });

  return (
    <section
      aria-labelledby="services-process-title"
      className="relative overflow-hidden py-16 md:py-24"
    >
      <Container className="relative">
        <SectionHeading
          id="services-process-title" titleClassName={SECTION_TITLE_CLASS}
          eyebrow={`03 – ${nav('services')}`}
        >
          {t('processTitle')}
        </SectionHeading>
        <ProcessSteps
          steps={STEP_KEYS.map((key) => ({
            id: key,
            title: t(`steps.${key}.title`),
            text: t(`steps.${key}.text`),
          }))}
        />
      </Container>
    </section>
  );
}
