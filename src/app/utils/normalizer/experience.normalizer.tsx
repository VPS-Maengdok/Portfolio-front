import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { LocaleType } from '@/types/i18n/locale.type';
import { Experience, ExperienceI18n } from '@/types/api/experience.type';
import { TranslateFn } from '@/types/i18n/translate.type';
import { normalizeCountry } from './country.normalizer';
import { normalizeDate } from './date.normalizer';
import { normalizeSkills } from './skill.normalizer';
import { normalizeTechnologies } from './technology.normalizer';
import { normalizeTranslations } from './translation.normalizer';

export const normalizeExperience = (
  experience: Experience,
  t: TranslateFn,
  className: string,
  isMobileScreen: boolean = false,
  locale: LocaleType = 'fr',
) => {
  return (
    <div className={`${className}-container`}>
      {normalizeTranslations<ExperienceI18n>(experience.i18n).map((i18n) => (
        <div
          key={`${className}-${experience.id}-${i18n.locale.id}`}
          data-experience-id={experience.id}
          className={`${className}-content`}
        >
          {experience?.technology && experience.technology.length > 0 && (
            <div className={`${className}-technology-container`}>
              {normalizeTechnologies(
                experience.technology,
                `${className}-technology`,
              )}
            </div>
          )}
          <h3 className="card-title">{i18n.label}</h3>
          {experience.company && (
            <div className={`${className}-company`}>
              <p>
                <span>@</span>
                {safeHref(experience.company.url) ? (
                  <a
                    href={safeHref(experience.company.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {experience.company.label}
                  </a>
                ) : (
                  experience.company.label
                )}
              </p>
              <div className={`${className}-country-dates`}>
                {!isMobileScreen && <span>{'|'}</span>}
                <p>{experience.company.city}, </p>
                {normalizeCountry(
                  experience.company.country,
                  `${className}-country`,
                )}
                <span>{'|'}</span>

                <div className={`${className}-company-dates`}>
                  <p>{normalizeDate(experience.startingDate, locale)}</p>
                  <span> {'->'} </span>
                  {experience.isCurrentWork ? (
                    <p>{t('resume.experience.actualWork')}</p>
                  ) : (
                    <p>
                      {experience.endingDate
                        ? normalizeDate(experience.endingDate, locale)
                        : undefined}
                    </p>
                  )}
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

          {experience?.skill && experience.skill.length > 0 && (
            <div>
              <h4 className="card-subtitle">{t('common.skills')}</h4>
              {normalizeSkills(experience.skill, `${className}-skill`)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
