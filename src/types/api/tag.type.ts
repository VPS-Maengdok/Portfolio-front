import { EmptyI18n, I18n } from './i18n.type';

export type Tag = {
  id: number;
  i18n: I18n | EmptyI18n;
};

export type TagI18n = I18n;
