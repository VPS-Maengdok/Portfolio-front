import { EmptyI18n, I18n } from './i18n.type';

export type WorkType = {
  id: number;
  i18n: I18n | EmptyI18n;
  curriculum: number | null;
};

export type WorkTypeI18n = I18n;
