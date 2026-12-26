import { groupSkills } from '@/app/utils/resume/skillGroups';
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

  const groups = groupSkills(curriculum.skill);
  const isGrouped = groups.some((group) => group.title !== null);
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
      {groups.length > 0 ? (
        <ResumeSection id="skills" title={t('skills.title')}>
          <div className="flex flex-col gap-5">
            {groups.map((group) => (
              <div key={group.key} className="print:break-inside-avoid">
                {isGrouped ? (
                  <h3 className="mb-[0.3rem] font-display text-[1.35rem] font-medium leading-normal">
                    {group.title ?? t('skills.other')}
                  </h3>
                ) : null}
                <ul className="flex flex-wrap text-fg-muted">
                  {group.skills.map((skill, index) => (
                    <li
                      key={`${group.key}-${index}-${skill}`}
                      className="before:mx-[0.5em] before:content-['·'] first:before:content-none"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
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
