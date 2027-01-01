import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import Container from '@/component/ui/container';
import CountryList from '@/component/ui/countryList';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import TextLink from '@/component/ui/textLink';
import Watermark from '@/component/ui/watermark';
import { Curriculum } from '@/types/api/curriculum.type';
import { getTranslations } from 'next-intl/server';
import { PASSION_KEYS } from './passionKeys';

type AboutProps = {
  locale: string;
  curriculum: Curriculum | null;
};

export default async function About({ locale, curriculum }: AboutProps) {
  const t = await getTranslations({ locale, namespace: 'home.about' });
  const p = await getTranslations({ locale, namespace: 'home.passions' });

  const languages = (curriculum?.language ?? []).flatMap((language) =>
    normalizeTranslations(language.i18n).map((i18n) => ({
      id: `${language.id}-${i18n.locale}`,
      label: i18n.label,
      level: i18n.level,
    })),
  );
  const countries = curriculum?.expectedCountry ?? [];
  const hasCountries = countries.some(
    (country) => normalizeTranslations(country.i18n).length > 0,
  );

  return (
    <section
      aria-labelledby="home-about-title"
      className="relative overflow-hidden bg-surface py-16 md:py-24"
    >
      <Watermark glyph={t('watermark')} />
      <Container className="relative flex flex-col gap-10">
        <SectionHeading id="home-about-title" titleClassName={SECTION_TITLE_CLASS} eyebrow={`01 – ${t('title')}`}>
          {t('headline')}
        </SectionHeading>
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div className="flex flex-col gap-6">
            <p className="text-lead">{t('intro')}</p>
            {languages.length > 0 || hasCountries ? (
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
                {hasCountries ? (
                  <div>
                    <dt className="text-eyebrow font-medium uppercase tracking-label text-support">
                      {t('mobility')}
                    </dt>
                    <dd>
                      <CountryList countries={countries} />
                    </dd>
                  </div>
                ) : null}
              </dl>
            ) : null}
            <p>
              <TextLink href="/resume">{t('resume')}</TextLink>
            </p>
          </div>
          <div>
            <h3 className="sr-only">{p('title')}</h3>
            <ul>
              {PASSION_KEYS.map((key) => (
                <li
                  key={key}
                  className="grid gap-1 border-t border-border py-4 last:border-b md:grid-cols-[10rem_1fr] md:gap-4"
                >
                  <b className="font-display text-heading-3 text-highlight">
                    {p(`items.${key}.label`)}
                  </b>
                  <span className="text-fg-muted">{p(`items.${key}.text`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
