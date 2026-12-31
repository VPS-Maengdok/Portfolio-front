import { EmptyI18n, I18n } from './i18n.type';

export type ServiceOfferPeriod = 'month';

export type ServiceOfferI18n = I18n & {
  items: string[];
};

export type ServiceOffer = {
  id: number;
  priceFrom: number;
  period: ServiceOfferPeriod | null;
  isHighlighted: boolean;
  isExample: boolean;
  isActive: boolean;
  position: number;
  i18n: ServiceOfferI18n | EmptyI18n;
};
