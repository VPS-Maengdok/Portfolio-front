import Container from '@/component/ui/container';
import LegalSection, { LegalParagraph } from '@/component/ui/legalSection';
import { LEGAL_VALUES } from '@/lib/legalValues';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import Watermark from '@/component/ui/watermark';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

type LegalPageProps = {
  locale: string;
  id: string;
  glyph: string;
  title: ReactNode;
  lead: ReactNode;
  updatedLabel: string;
  children: ReactNode;
};

export default async function LegalPage({
  locale,
  id,
  glyph,
  title,
  lead,
  updatedLabel,
  children,
}: LegalPageProps) {
  const notice = await getTranslations({ locale, namespace: 'notice' });

  return (
    <section
      aria-labelledby={id}
      className="relative overflow-hidden pt-[clamp(3rem,7vw,5rem)] pb-16 md:pb-24"
    >
      <Watermark glyph={glyph} />
      <Container className="relative flex flex-col">
        <SectionHeading
          id={id}
          titleClassName={SECTION_TITLE_CLASS}
          level={1}
          lead={<span className="block max-w-[58ch]">{lead}</span>}
        >
          {title}
        </SectionHeading>
        <p className="m-0 mt-5 max-w-[58ch] border-s-2 border-highlight ps-3 text-control text-fg">{notice('draft')}</p>
        {children}
        <LegalSection name="legal-version" title={notice('version.title')}>
          <LegalParagraph>{notice('version.text')}</LegalParagraph>
          <LegalParagraph>
            {`${updatedLabel} : ${LEGAL_VALUES.updatedAt}`}
          </LegalParagraph>
        </LegalSection>
      </Container>
    </section>
  );
}
