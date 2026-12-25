import { EmptyI18n, I18n } from './i18n.type';

export type SkillCategory = {
  id: number;
  code: string;
  position: number;
  i18n: I18n | EmptyI18n;
};

export type Skill = {
  id: number;
  i18n: I18n | EmptyI18n;
  curriculum: number | null;
  category?: SkillCategory | null;
};

export type SkillI18n = I18n;
