import { EmptyI18n, I18n } from './i18n.type';

export type Status = {
  id: number;
  i18n: I18n | EmptyI18n;
};

export type StatusI18n = I18n;
