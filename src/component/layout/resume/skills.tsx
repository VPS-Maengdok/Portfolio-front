import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { Curriculum } from '@/types/api/curriculum.type';
import { getTranslations } from 'next-intl/server';
import Chips from './chips';
import ResumeSection from './section';

type ResumeSkillsProps = {
  locale: string;
  curriculum: Curriculum;
};

export default async function ResumeSkills({
  locale,
  curriculum,
}: ResumeSkillsProps) {
  const t = await getTranslations({ locale, namespace: 'resume' });

  const skills = curriculum.skill.flatMap((skill) =>
    normalizeTranslations(skill.i18n).flatMap((i18n) =>
      i18n.label ? [i18n.label] : [],
    ),
  );
  const technologies = curriculum.technology.flatMap((technology) =>
    technology.label
      ? [
          {
            id: String(technology.id),
            label: technology.label,
            icon: technology.icon,
          },
        ]
      : [],
  );

  return (
    <>
      {skills.length > 0 ? (
        <ResumeSection id="skills" title={t('skills')}>
          <p className="text-fg-muted">{skills.join(' · ')}</p>
        </ResumeSection>
      ) : null}
      {technologies.length > 0 ? (
        <ResumeSection id="technologies" title={t('technologies')}>
          <Chips label={t('technologies')} items={technologies} />
        </ResumeSection>
      ) : null}
    </>
  );
}
