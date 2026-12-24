import Button from '@/component/ui/button';
import Container from '@/component/ui/container';
import { ApiErrorMessageKey } from '@/lib/apiError';
import { Curriculum } from '@/types/api/curriculum.type';
import { Link } from '@/types/api/link.type';
import { getTranslations } from 'next-intl/server';
import ResumeEducation from './education';
import ResumeExperience from './experience';
import ResumeHeader from './header';
import ResumeLanguages from './languages';
import ResumeProjects from './projects';
import ResumeSkills from './skills';
import ResumeProfile from './profile';

type ResumeProps = {
  locale: string;
  curriculum: Curriculum | null;
  links: Link[];
  summaries: Record<number, string>;
  errorKey: ApiErrorMessageKey | null;
};

export default async function Resume({
  locale,
  curriculum,
  links,
  summaries,
  errorKey,
}: ResumeProps) {
  if (!curriculum) {
    const t = await getTranslations({ locale, namespace: 'resume' });
    const errors = await getTranslations({ locale, namespace: 'apiErrors' });

    return (
      <Container
        as="section"
        size="document"
        className="flex flex-col items-start gap-4 py-12 md:py-24"
      >
        <h1 className="font-display text-heading-1">{t('title')}</h1>
        <div
          role="alert"
          className="flex flex-col items-start gap-3 border border-border border-l-4 border-l-accent bg-surface-raised p-6"
        >
          <h2 className="font-display text-heading-3">
            {t('unavailable.title')}
          </h2>
          <p>{errors(errorKey ?? 'unknown')}</p>
          <Button href="/resume" variant="secondary">
            {t('unavailable.retry')}
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container as="article" size="document" className="py-[clamp(2.5rem,6vw,5rem)]">
      <ResumeHeader locale={locale} curriculum={curriculum} links={links} />
      <ResumeProfile locale={locale} />
      <ResumeExperience locale={locale} items={curriculum.experience} />
      <ResumeEducation locale={locale} items={curriculum.education} />
      <ResumeSkills locale={locale} curriculum={curriculum} />
      <ResumeLanguages locale={locale} curriculum={curriculum} />
      <ResumeProjects locale={locale} items={curriculum.project}
        summaries={summaries}
      />
    </Container>
  );
}
