import Container from '@/component/ui/container';
import PlainText from '@/component/ui/plainText';
import Rule from '@/component/ui/rule';
import { useI18n } from '@/i18n/i18nContext';
import { CaseStudy as CaseStudyData } from '@/types/api/project.type';

type CaseStudyProps = {
  caseStudy: CaseStudyData | null;
};

type TextKey = 'problem' | 'solution' | 'result' | 'role';

const textKeys: TextKey[] = ['problem', 'solution', 'result', 'role'];

export default function CaseStudy({ caseStudy }: CaseStudyProps) {
  const { t } = useI18n();

  if (!caseStudy) return null;

  const texts = textKeys
    .map((key) => ({ key, value: caseStudy[key] }))
    .filter(({ value }) => typeof value === 'string' && value.trim() !== '');

  const weeks = caseStudy.durationWeeks;
  const duration =
    typeof weeks === 'number' && Number.isInteger(weeks) && weeks > 0
      ? weeks === 1
        ? t('projectDetails.weeksOne')
        : t('projectDetails.weeks').replace('{count}', String(weeks))
      : null;

  if (texts.length === 0 && !duration) return null;

  return (
    <>
      <Rule />
      <section
        id="case-study"
        className="relative"
        aria-labelledby="project-case-study-title"
      >
        <Container className="flex flex-col gap-6 py-12 md:py-16">
          <div>
            <p className="mb-3 text-eyebrow font-medium uppercase tracking-label text-highlight">
              {'02 – '}
              {t('projectDetails.caseStudy')}
            </p>
            <h2 id="project-case-study-title" className="font-display text-heading-2">
              {t('projectDetails.caseStudy')}
            </h2>
          </div>
          <dl className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
            {texts.map(({ key, value }) => (
              <div key={key} className="flex flex-col gap-2">
                <dt className="text-eyebrow font-medium uppercase tracking-label text-highlight">
                  {t(`projectDetails.${key}`)}
                </dt>
                <dd>
                  <PlainText text={value} className="flex flex-col gap-3" />
                </dd>
              </div>
            ))}
            {duration ? (
              <div className="flex flex-col gap-2 md:col-span-2">
                <dt className="text-eyebrow font-medium uppercase tracking-label text-highlight">
                  {t('projectDetails.duration')}
                </dt>
                <dd>{duration}</dd>
              </div>
            ) : null}
          </dl>
        </Container>
      </section>
    </>
  );
}
