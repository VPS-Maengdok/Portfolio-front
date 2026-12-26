import { Company } from './company.type';
import { EmptyI18n, I18nSlug } from './i18n.type';
import { Skill } from './skill.type';
import { Technology } from './technology.type';

export type ExperienceI18n = I18nSlug & {
  companySector?: string | null;
  description?: string | null;
};

export type Experience = {
  id: number;
  isCurrentWork: boolean | null;
  isCompanyVisible?: boolean;
  i18n: ExperienceI18n | EmptyI18n;
  company: Company | null;
  skill: Skill[];
  technology: Technology[];
  startingDate: string | null;
  endingDate: string | null;
  curriculum: number | null;
};
