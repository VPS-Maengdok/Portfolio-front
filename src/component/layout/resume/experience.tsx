import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { Experience, ExperienceI18n } from '@/types/api/experience.type';
import { getTranslations } from 'next-intl/server';
import Chips from './chips';
import { formatPeriod } from './period';
import ResumeSection from './section';
import { Timeline, TimelineItem } from './timeline';

type ResumeExperienceProps = {
  locale: string;
  items: Experience[];
};

export default async function ResumeExperience({
  locale,
  items,
}: ResumeExperienceProps) {
  const t = await getTranslations({ locale, namespace: 'resume' });
  const misc = await getTranslations({ locale, namespace: 'misc' });

  if (items.length === 0) return null;

  return (
    <ResumeSection id="experience" title={t('experience')} splittable>
      <Timeline>
        {items.map((item) => {
          const i18n = normalizeTranslations<ExperienceI18n>(item.i18n)[0];
          const company = item.isCompanyVisible === false ? null : item.company;
          const href = safeHref(company?.url);
          const companyName = company?.label
            ? href
              ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-highlight underline-offset-4 hover:text-accent"
                  >
                    {company.label}
                  </a>
                )
              : company.label
            : i18n?.companySector
              ? `${misc('organisation.hiddenCompany')} (${i18n.companySector})`
              : misc('organisation.hiddenCompany');

          return (
            <TimelineItem
              key={item.id}
              period={formatPeriod(
                item.startingDate,
                item.endingDate,
                item.isCurrentWork === true,
                t('ongoing'),
                locale,
              )}
              title={i18n?.label ?? ''}
              organisation={companyName}
              description={i18n?.description}
            >
              <Chips
                label={t('technologiesLabel')}
                items={item.technology.map((technology) => ({
                  icon: technology.icon,
                  id: String(technology.id),
                  label: technology.label ?? '',
                }))}
              />
            </TimelineItem>
          );
        })}
      </Timeline>
    </ResumeSection>
  );
}
