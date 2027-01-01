import { EmptyI18n, I18n } from './i18n.type';

export const KNOWN_VISA_TYPES = [
  'required',
  'working_holiday',
  'student',
  'work',
  'digital_nomad',
  'other',
] as const;

export type Country = {
  id: number;
  shortened: string | null;
  visaType: string | null;
  visaTypeLabel: string | null;
  i18n: I18n | EmptyI18n;
};

export type CountryI18n = I18n;
