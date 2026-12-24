import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { Curriculum } from '@/types/api/curriculum.type';
import { getTranslations } from 'next-intl/server';
import ResumeSection from './section';

type ResumeLanguagesProps = {
  locale: string;
  curriculum: Curriculum;
};

export default async function ResumeLanguages({
  locale,
  curriculum,
}: ResumeLanguagesProps) {
  const t = await getTranslations({ locale, namespace: 'resume' });

  const languages = curriculum.language.flatMap((language) =>
    normalizeTranslations(language.i18n).map((i18n) => ({
      id: `${language.id}-${i18n.locale}`,
      label: i18n.label,
      level: i18n.level,
    })),
  );
  const countries = curriculum.expectedCountry.flatMap((country) =>
    normalizeTranslations(country.i18n).map((i18n) => i18n.label),
  );

  if (languages.length === 0 && countries.length === 0) return null;

  return (
    <ResumeSection id="languages" title={t('languages')}>
      <dl className="grid gap-4">
        {languages.length > 0 ? (
          <div>
            <dt className="text-eyebrow font-medium uppercase tracking-label text-support">
              {t('languages')}
            </dt>
            <dd>
              {languages.map((language, index) => (
                <span key={language.id}>
                  {index > 0 ? ' · ' : null}
                  {language.label}
                  {language.level ? (
                    <small className="text-fg-muted">{` (${language.level})`}</small>
                  ) : null}
                </span>
              ))}
            </dd>
          </div>
        ) : null}
        {countries.length > 0 ? (
          <div>
            <dt className="text-eyebrow font-medium uppercase tracking-label text-support">
              {t('mobility')}
            </dt>
            <dd>{countries.join(', ')}</dd>
          </div>
        ) : null}
      </dl>
    </ResumeSection>
  );
}
