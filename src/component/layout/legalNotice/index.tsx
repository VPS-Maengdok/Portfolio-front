import LegalPage from '@/component/ui/legalPage';
import LegalSection, {
  LegalFact,
  LegalFacts,
  LegalParagraph,
} from '@/component/ui/legalSection';
import TextLink from '@/component/ui/textLink';
import {
  formatLegalDate,
  LEGAL_VALUES,
  mailtoHref,
  telHref,
} from '@/lib/legalValues';
import { getTranslations } from 'next-intl/server';

export default async function LegalNotice({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'legalNotice' });

  return (
    <LegalPage
      locale={locale}
      id="legal-notice-title"
      glyph={t('watermark')}
      title={t('title')}
      lead={t('intro')}
    >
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
          <LegalFact label={t('publisher.statusLabel')}>
            {t('publisher.status')}
          </LegalFact>
          <LegalFact label={t('publisher.activityLabel')}>
            <span className="block">{t('publisher.profession')}</span>
            <span className="block">
              {`${t('publisher.apeLabel')} : ${LEGAL_VALUES.ape}, ${t('publisher.apeActivity')}`}
            </span>
          </LegalFact>
          <LegalFact label={t('publisher.siretLabel')}>
            {LEGAL_VALUES.siret}
          </LegalFact>
          <LegalFact label={t('publisher.sirenLabel')}>
            {LEGAL_VALUES.siren}
          </LegalFact>
          <LegalFact label={t('publisher.registryLabel')}>
            {t('publisher.registry')}
          </LegalFact>
          <LegalFact label={t('publisher.creationDateLabel')}>
            {formatLegalDate(LEGAL_VALUES.creationDate, locale)}
          </LegalFact>
          <LegalFact label={t('publisher.registrationDateLabel')}>
            {formatLegalDate(LEGAL_VALUES.registrationDate, locale)}
          </LegalFact>
          <LegalFact label={t('publisher.vatLabel')}>
            {t('publisher.vat')}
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
      </LegalSection>
      <LegalSection name="legal-notice-director" title={t('director.title')}>
        <LegalParagraph>{t('director.text')}</LegalParagraph>
      </LegalSection>
      <LegalSection name="legal-notice-dpo" title={t('dpo.title')}>
        <LegalParagraph>{t('dpo.text')}</LegalParagraph>
      </LegalSection>
      <LegalSection name="legal-notice-host" title={t('host.title')}>
        <LegalFacts>
          <LegalFact label={t('host.nameLabel')}>{LEGAL_VALUES.hostName}</LegalFact>
          <LegalFact label={t('host.capitalLabel')}>
            {LEGAL_VALUES.hostCapital}
          </LegalFact>
          <LegalFact label={t('host.registryLabel')}>
            {LEGAL_VALUES.hostRcs}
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
      </LegalSection>
      <LegalSection
        name="legal-notice-intellectual-property"
        title={t('intellectualProperty.title')}
      >
        <LegalParagraph>{t('intellectualProperty.text')}</LegalParagraph>
      </LegalSection>
      <LegalSection name="legal-notice-data" title={t('data.title')}>
        <LegalParagraph>{t('data.text')}</LegalParagraph>
        <LegalParagraph>
          <TextLink href="/privacy">{t('data.link')}</TextLink>
        </LegalParagraph>
      </LegalSection>
      <p className="m-0 mt-8 text-caption text-fg-muted">
        {`${t('updatedLabel')} : ${LEGAL_VALUES.updatedAt}`}
      </p>
    </LegalPage>
  );
}
