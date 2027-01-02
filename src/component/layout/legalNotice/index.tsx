import Container from '@/component/ui/container';
import LegalSection, {
  LegalFact,
  LegalFacts,
  LegalParagraph,
} from '@/component/ui/legalSection';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import TextLink from '@/component/ui/textLink';
import { LEGAL_VALUES, mailtoHref, telHref } from '@/lib/legalValues';
import { getTranslations } from 'next-intl/server';

export default async function LegalNotice({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'legalNotice' });

  return (
    <Container
      size="document"
      className="flex flex-col gap-12 py-16 md:py-24"
    >
      <SectionHeading
        id="legal-notice-title"
        titleClassName={SECTION_TITLE_CLASS}
        level={1}
        lead={t('intro')}
      >
        {t('title')}
      </SectionHeading>
      <LegalSection name="legal-notice-publisher" title={t('publisher.title')}>
        <LegalFacts>
          <LegalFact label={t('publisher.nameLabel')}>
            {LEGAL_VALUES.publisherName}
          </LegalFact>
          <LegalFact label={t('publisher.pseudonymLabel')}>
            {LEGAL_VALUES.pseudonym}
          </LegalFact>
          <LegalFact label={t('publisher.tradeNameLabel')}>
            {LEGAL_VALUES.tradeName}
          </LegalFact>
          <LegalFact label={t('publisher.siretLabel')}>
            {LEGAL_VALUES.siret}
          </LegalFact>
          <LegalFact label={t('publisher.apeLabel')}>
            {`${LEGAL_VALUES.ape} (${t('publisher.apeActivity')})`}
          </LegalFact>
          <LegalFact label={t('publisher.addressLabel')}>
            {LEGAL_VALUES.address}
          </LegalFact>
          <LegalFact label={t('publisher.emailLabel')}>
            <TextLink href={mailtoHref(LEGAL_VALUES.email)} contact>
              {LEGAL_VALUES.email}
            </TextLink>
          </LegalFact>
          <LegalFact label={t('publisher.phoneLabel')}>
            <TextLink href={telHref(LEGAL_VALUES.phone)} contact>
              {LEGAL_VALUES.phone}
            </TextLink>
          </LegalFact>
        </LegalFacts>
        <LegalParagraph>{t('publisher.status')}</LegalParagraph>
        <LegalParagraph>{t('publisher.profession')}</LegalParagraph>
        <LegalParagraph>{t('publisher.registry')}</LegalParagraph>
        <LegalParagraph>{t('publisher.vat')}</LegalParagraph>
      </LegalSection>
      <LegalSection name="legal-notice-director" title={t('director.title')}>
        <LegalParagraph>{t('director.text')}</LegalParagraph>
      </LegalSection>
      <LegalSection name="legal-notice-dpo" title={t('dpo.title')}>
        <LegalParagraph>{t('dpo.text')}</LegalParagraph>
      </LegalSection>
      <LegalSection name="legal-notice-host" title={t('host.title')}>
        <LegalParagraph>{LEGAL_VALUES.hostName}</LegalParagraph>
        <LegalFacts>
          <LegalFact label={t('host.capitalLabel')}>
            {LEGAL_VALUES.hostCapital}
          </LegalFact>
          <LegalFact label={t('host.addressLabel')}>
            {LEGAL_VALUES.hostAddress}
          </LegalFact>
          <LegalFact label={t('host.phoneLabel')}>
            <TextLink href={telHref(LEGAL_VALUES.hostPhone)} contact>
              {LEGAL_VALUES.hostPhone}
            </TextLink>
          </LegalFact>
        </LegalFacts>
        <LegalParagraph>{LEGAL_VALUES.hostRcs}</LegalParagraph>
      </LegalSection>
      <LegalSection name="legal-notice-data" title={t('data.title')}>
        <LegalParagraph>{t('data.text')}</LegalParagraph>
        <LegalParagraph>
          <TextLink href="/privacy">{t('data.link')}</TextLink>
        </LegalParagraph>
      </LegalSection>
      <p className="m-0 text-caption text-fg-muted">
        {`${t('updatedLabel')} : ${LEGAL_VALUES.updatedAt}`}
      </p>
    </Container>
  );
}
