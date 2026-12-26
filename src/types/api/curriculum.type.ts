import { Country } from './country.type';
import { Education } from './education.type';
import { Experience } from './experience.type';
import { EmptyI18n, I18nSlug } from './i18n.type';
import { Language } from './language.type';
import { Link } from './link.type';
import { ProjectCv } from './project.type';
import { Skill } from './skill.type';
import { Technology } from './technology.type';
import { WorkType } from './workType.type';

export type ContractType =
  | 'permanent'
  | 'fixed_term'
  | 'freelance'
  | 'internship'
  | 'apprenticeship';

export type Curriculum = {
  contractType?: ContractType | null;
  contractTypeLabel?: string | null;
  isOpenToFreelance?: boolean | null;
  id: number;
  firstname: string | null;
  lastname: string | null;
  city: string | null;
  isFreelance: boolean | null;
  freelanceCompanyName: string | null;
  isAvailable: boolean | null;
  hasVisa: boolean | null;
  i18n: I18nSlug | EmptyI18n;
  location: Country | null;
  visaAvailableFor: Country[];
  expectedCountry: Country[];
  workType: WorkType[] | WorkType | null;
  link: Link[];
  experience: Experience[];
  education: Education[];
  technology: Technology[];
  skill: Skill[];
  project: ProjectCv[];
  language: Language[];
};
