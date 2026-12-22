import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { TranslateFn } from '@/types/i18n/translate.type';
import { LocaleType } from '@/types/i18n/locale.type';
import { Education, EducationI18n } from '@/types/api/education.type';
import { normalizeCountry } from './country.normalizer';
import { normalizeDate } from './date.normalizer';
import { normalizeSkills } from './skill.normalizer';
import { normalizeTechnologies } from './technology.normalizer';
import { normalizeTranslations } from './translation.normalizer';

export const normalizeEducation = (
  education: Education,
  t: TranslateFn,
  className: string,
  isMobileScreen: boolean = false,
  locale: LocaleType = 'fr',
) => {
  return (
    <div className={`${className}-container`}>
      {normalizeTranslations<EducationI18n>(education.i18n).map((i18n) => (
        <div
          key={`${className}-${education.id}-${i18n.locale.id}`}
          className={`${className}-content`}
          data-education-id={education.id}
        >
          {education?.technology && education.technology.length > 0 && (
            <div className={`${className} technology-container`}>
              {normalizeTechnologies(
                education.technology,
                `${className}-technology`,
              )}
            </div>
          )}
          <h3 className="card-title">
            {i18n.diploma} <span>|</span> {i18n.label}
          </h3>
          {education.school && (
            <div className={`${className}-school`}>
              <p>
                <span>@</span>
                {safeHref(education.school.url) ? (
                  <a
                    href={safeHref(education.school.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {education.school.label}
                  </a>
                ) : (
                  education.school.label
                )}
              </p>

              <div className={`${className}-country-dates`}>
                {!isMobileScreen && <span>{'|'}</span>}
                <p>{education.school.city}, </p>
                {normalizeCountry(
                  education.school.country,
                  `${className}-country`,
                )}
                <span>{'|'}</span>

                <div className={`${className}-school-dates`}>
                  <p>{normalizeDate(education.startingDate, locale)}</p>
                  <span>{'->'}</span>
                  <p>
                    {education.endingDate
                      ? normalizeDate(education.endingDate, locale)
                      : undefined}
                  </p>
                </div>
              </div>
            </div>
          )}

          {i18n.description && (
            <div className={`${className}-description whitespace-pre-line`}>
              {i18n.description}
            </div>
          )}

          {!i18n.description && <div className={`${className}-description`} />}

          {education?.skill && education.skill.length > 0 && (
            <div>
              <h4 className="card-subtitle">{t('common.skills')}</h4>
              {normalizeSkills(education.skill, `${className}-skill`)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
