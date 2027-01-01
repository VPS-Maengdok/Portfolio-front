import { EmptyI18n, I18n } from './i18n.type';

export const SERVICE_OPTION_KINDS = [
  'type',
  'feature',
  'complexity',
  'delay',
] as const;

export type ServiceOptionKind = (typeof SERVICE_OPTION_KINDS)[number];

export type ServiceOptionI18n = I18n & {
  description: string | null;
};

export type ServiceOption = {
  id: number;
  kind: ServiceOptionKind;
  code: string;
  price: number | null;
  weeks: number | null;
  multiplier: number | null;
  weeksFactor: number | null;
  isExample: boolean;
  isActive: boolean;
  position: number;
  i18n: ServiceOptionI18n | EmptyI18n;
};
