import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { Skill } from '@/types/api/skill.type';

export type SkillGroup = {
  key: string;
  title: string | null;
  skills: string[];
};

type Bucket = { position: number; title: string; skills: string[] };

export const groupSkills = (skills: Skill[]): SkillGroup[] => {
  const buckets = new Map<number, Bucket>();
  const others: string[] = [];

  skills.forEach((skill) => {
    const label = normalizeTranslations(skill.i18n)[0]?.label;
    if (!label) return;

    const category = skill.category;
    const title = category
      ? normalizeTranslations(category.i18n)[0]?.label
      : null;

    if (!category || !title) {
      others.push(label);
      return;
    }

    const bucket = buckets.get(category.id) ?? {
      position: category.position,
      title,
      skills: [],
    };
    bucket.skills.push(label);
    buckets.set(category.id, bucket);
  });

  const groups: SkillGroup[] = [...buckets.entries()]
    .sort(([idA, a], [idB, b]) => a.position - b.position || idA - idB)
    .map(([id, bucket]) => ({
      key: `category-${id}`,
      title: bucket.title,
      skills: bucket.skills,
    }));

  if (others.length > 0) {
    groups.push({ key: 'other', title: null, skills: others });
  }

  return groups;
};
