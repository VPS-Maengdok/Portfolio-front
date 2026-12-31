import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { ServiceOffer } from '@/types/api/serviceOffer.type';
import { ServiceOption } from '@/types/api/serviceOption.type';

export type OfferContent = {
  offer: ServiceOffer;
  label: string;
  items: string[];
};

export type OptionContent = {
  option: ServiceOption;
  label: string;
};

export const formatEuros = (locale: string, amount: number) =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);

export const formatMultiplier = (locale: string, value: number) =>
  new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value);

export function offerContents(offers: ServiceOffer[]): OfferContent[] {
  return offers
    .map((offer) => {
      const translation = normalizeTranslations(offer.i18n)[0];
      const label = translation?.label?.trim();
      const items = (translation?.items ?? []).filter(
        (item) => item.trim() !== '',
      );
      return label ? { offer, label, items } : null;
    })
    .filter((entry): entry is OfferContent => entry !== null);
}

export function optionContents(options: ServiceOption[]): OptionContent[] {
  return options
    .map((option) => {
      const label = normalizeTranslations(option.i18n)[0]?.label?.trim();
      return label ? { option, label } : null;
    })
    .filter((entry): entry is OptionContent => entry !== null);
}
