import LegalPage from '@/component/ui/legalPage';
import LegalSection, {
  LegalFact,
  LegalFacts,
  LegalList,
  LegalParagraph,
} from '@/component/ui/legalSection';
import TextLink from '@/component/ui/textLink';
import { LEGAL_VALUES, mailtoHref } from '@/lib/legalValues';
import { getTranslations } from 'next-intl/server';

const SECTIONS = [
  {
    key: 'quote',
    paragraphs: [
      'data',
      'consent',
      'purpose',
      'storage',
      'retention',
      'notification',
      'backups',
    ],
  },
  { key: 'abuse', paragraphs: ['text'] },
  { key: 'queue', paragraphs: ['text'] },
  { key: 'logs', paragraphs: ['text'] },
  { key: 'cookies', paragraphs: ['text', 'none'] },
  {
    key: 'audience',
    paragraphs: ['tool', 'privacy', 'dnt', 'events', 'purpose', 'retention'],
  },
  { key: 'legalBasis', paragraphs: ['quote', 'technical'] },
  { key: 'recipients', paragraphs: ['text'] },
  { key: 'transfers', paragraphs: ['text'] },
  { key: 'mandatory', paragraphs: ['text'] },
  { key: 'rights', paragraphs: ['text', 'delay', 'authority'] },
] as const;

const RETENTION_KEYS = [
  'quote',
  'invoice',
  'notification',
  'backups',
  'rateLimit',
  'queue',
  'deletionLog',
  'logs',
  'cookie',
  'audience',
] as const;

const ANCHORS: Partial<Record<(typeof SECTIONS)[number]['key'], string>> = {
  audience: 'audience',
};

export default async function Privacy({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'privacy' });

  return (
    <LegalPage
      locale={locale}
      id="privacy-title"
      glyph={t('watermark')}
      title={t('title')}
      lead={t('intro')}
    >
      <LegalSection name="privacy-controller" title={t('controller.title')}>
        <LegalParagraph>{t('controller.text')}</LegalParagraph>
        <LegalFacts>
          <LegalFact label={t('controller.emailLabel')}>
            <TextLink href={mailtoHref(LEGAL_VALUES.email)} contact>
              {LEGAL_VALUES.email}
            </TextLink>
          </LegalFact>
          <LegalFact label={t('controller.addressLabel')}>
            {LEGAL_VALUES.address}
          </LegalFact>
        </LegalFacts>
      </LegalSection>
      {SECTIONS.map((section) => (
        <LegalSection
          key={section.key}
          name={`privacy-${section.key}`}
          anchor={ANCHORS[section.key]}
          title={t(`${section.key}.title`)}
        >
          {section.paragraphs.map((paragraph) => (
            <LegalParagraph key={paragraph}>
              {t(`${section.key}.${paragraph}` as Parameters<typeof t>[0])}
            </LegalParagraph>
          ))}
        </LegalSection>
      ))}
      <LegalSection name="privacy-retention" title={t('retention.title')}>
        <LegalParagraph>{t('retention.intro')}</LegalParagraph>
        <LegalList>
          {RETENTION_KEYS.map((key) => (
            <li key={key}>{t(`retention.${key}`)}</li>
          ))}
        </LegalList>
      </LegalSection>
      <p className="m-0 mt-8 text-caption text-fg-muted">
        {`${t('updatedLabel')} : ${LEGAL_VALUES.updatedAt}`}
      </p>
    </LegalPage>
  );
}
