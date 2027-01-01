import { EmptyI18n, I18n } from './i18n.type';

export type Country = {
  id: number;
  shortened: string | null;
  visaType: string | null;
  visaTypeLabel: string | null;
  i18n: I18n | EmptyI18n;
};

export type CountryI18n = I18n;
