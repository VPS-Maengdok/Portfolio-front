import { EmptyI18n, I18n } from './i18n.type';

export type Skill = {
  id: number;
  i18n: I18n | EmptyI18n;
  curriculum: number | null;
};

export type SkillI18n = I18n;
