import { EmptyI18n, I18nSlug } from './i18n.type';
import { School } from './school.type';
import { Skill } from './skill.type';
import { Technology } from './technology.type';

export type EducationI18n = I18nSlug & {
  diploma?: string | null;
  description?: string | null;
};

export type Education = {
  id: number;
  i18n: EducationI18n | EmptyI18n;
  school: School | null;
  skill: Skill[];
  technology: Technology[];
  startingDate: string | null;
  endingDate: string | null;
  curriculum: number | null;
};
