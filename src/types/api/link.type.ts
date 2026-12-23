import { EmptyI18n, I18n } from './i18n.type';

export type Link = {
  id: number;
  icon: string | null;
  i18n: I18n | EmptyI18n;
  url: string | null;
  repositoryUrl: string | null;
  isProject: boolean;
  project: number | null;
  curriculum: number | null;
};

export type LinkI18n = I18n;
