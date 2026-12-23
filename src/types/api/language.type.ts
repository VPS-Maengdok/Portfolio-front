import { EmptyI18n, I18n } from './i18n.type';

export type LanguageI18n = I18n & {
  shortened?: string | null;
  level?: string | null;
};

export type Language = {
  id: number;
  i18n: LanguageI18n | EmptyI18n;
  curriculum: number | null;
};
