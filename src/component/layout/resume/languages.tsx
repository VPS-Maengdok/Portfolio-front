import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { Curriculum } from '@/types/api/curriculum.type';
import { getTranslations } from 'next-intl/server';
import ResumeSection from './section';

type ResumeLanguagesProps = {
  locale: string;
  curriculum: Curriculum;
};

const termClass =
  'text-[0.75rem] font-medium uppercase tracking-[0.18em] text-support [&:lang(ko)]:font-semibold';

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
    normalizeTranslations(country.i18n).map((i18n) => ({
      id: `${country.id}-${i18n.locale}`,
      label: i18n.label,
      visa: country.visaTypeLabel?.trim() || null,
    })),
  );

  if (languages.length === 0 && countries.length === 0) return null;

  return (
    <ResumeSection id="languages" title={t('languages')}>
      <dl className="mt-6 grid gap-4">
        {languages.length > 0 ? (
          <div>
            <dt className={termClass}>{t('languages')}</dt>
            <dd className="mt-[0.1rem]">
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
            <dt className={termClass}>{t('mobility')}</dt>
            <dd className="mt-[0.1rem]">
              {countries.map((country, index) => (
                <span key={country.id}>
                  {index > 0 ? ', ' : null}
                  {country.label}
                  {country.visa ? (
                    <small className="text-fg-muted">{` (${country.visa})`}</small>
                  ) : null}
                </span>
              ))}
            </dd>
          </div>
        ) : null}
      </dl>
    </ResumeSection>
  );
}
