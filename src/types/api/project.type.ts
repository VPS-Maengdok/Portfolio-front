import { Company } from './company.type';
import { EmptyI18n, I18nSlug } from './i18n.type';
import { Link } from './link.type';
import { Picture } from './picture.type';
import { School } from './school.type';
import { Skill } from './skill.type';
import { Status } from './status.type';
import { Tag } from './tag.type';
import { Technology } from './technology.type';
import { LocaleType } from '../i18n/locale.type';

export type CaseStudy = {
  durationWeeks: number | null;
  problem: string | null;
  solution: string | null;
  result: string | null;
  role: string | null;
};

export type Alternate = {
  locale: LocaleType;
  slug: string;
};

export type ProjectBase = {
  id: number;
  isHidden: boolean | null;
  isExample?: boolean;
  isCompanyVisible?: boolean;
  isSchoolVisible?: boolean;
  company: Company | null;
  school: School | null;
  status: Status | null;
  skill: Skill[];
  technology: Technology[];
  tag: Tag[];
  picture: Picture[] | Picture | null;
  link: Link[];
  creationDate: string | null;
  curriculum: number | null;
};

export type ProjectListI18n = I18nSlug & {
  shortDescription?: string | null;
  companySector?: string | null;
};

export type ProjectDetailsI18n = I18nSlug & {
  description?: string | null;
  shortDescription?: string | null;
  companySector?: string | null;
};

export type ProjectCvI18n = I18nSlug & {
  cvDescription?: string | null;
  companySector?: string | null;
};

export type ProjectList = ProjectBase & {
  i18n: ProjectListI18n | EmptyI18n;
  hasCaseStudy: boolean;
};

export type ProjectDetails = ProjectBase & {
  i18n: ProjectDetailsI18n | EmptyI18n;
  caseStudy: CaseStudy | null;
  alternates: Alternate[];
};

export type ProjectCv = ProjectBase & {
  i18n: ProjectCvI18n | EmptyI18n;
};

export type ProjectCardI18n = ProjectListI18n | ProjectCvI18n;

export type ProjectCard = ProjectList | ProjectCv;
