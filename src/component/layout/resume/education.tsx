import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { Education, EducationI18n } from '@/types/api/education.type';
import { getTranslations } from 'next-intl/server';
import { formatPeriod } from './period';
import ResumeSection from './section';
import { Timeline, TimelineItem } from './timeline';

type ResumeEducationProps = {
  locale: string;
  items: Education[];
};

export default async function ResumeEducation({
  locale,
  items,
}: ResumeEducationProps) {
  const t = await getTranslations({ locale, namespace: 'resume' });

  if (items.length === 0) return null;

  return (
    <ResumeSection id="education" title={t('education')}>
      <Timeline>
        {items.map((item) => {
          const i18n = normalizeTranslations<EducationI18n>(item.i18n)[0];
          const organisation = [item.school?.label, i18n?.diploma]
            .filter(Boolean)
            .join(' · ');

          return (
            <TimelineItem
              key={item.id}
              period={formatPeriod(
                item.startingDate,
                item.endingDate,
                false,
                t('ongoing'),
                locale,
              )}
              title={i18n?.label ?? ''}
              organisation={organisation}
              description={i18n?.description}
            />
          );
        })}
      </Timeline>
    </ResumeSection>
  );
}
