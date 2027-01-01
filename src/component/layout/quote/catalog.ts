import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import {
  ServiceOption,
  ServiceOptionI18n,
  ServiceOptionKind,
} from '@/types/api/serviceOption.type';

export type QuoteChoice = {
  code: string;
  label: string;
  description: string | null;
  price: number | null;
  multiplier: number | null;
  isExample: boolean;
};

export type QuoteCatalog = Record<
  'types' | 'features' | 'complexities' | 'delays',
  QuoteChoice[]
>;

const KIND_TO_GROUP: Record<ServiceOptionKind, keyof QuoteCatalog> = {
  type: 'types',
  feature: 'features',
  complexity: 'complexities',
  delay: 'delays',
};

const toChoice = (option: ServiceOption): QuoteChoice | null => {
  const translation = normalizeTranslations<ServiceOptionI18n>(
    option.i18n as ServiceOptionI18n | ServiceOptionI18n[],
  )[0];
  const label = translation?.label?.trim();
  if (!label) return null;
  return {
    code: option.code,
    label,
    description: translation?.description?.trim() || null,
    price: option.price,
    multiplier: option.multiplier,
    isExample: option.isExample,
  };
};

export function buildQuoteCatalog(
  options: ServiceOption[] | null,
): QuoteCatalog | null {
  if (options === null) return null;

  const catalog: QuoteCatalog = {
    types: [],
    features: [],
    complexities: [],
    delays: [],
  };

  [...options]
    .filter((option) => option.isActive)
    .sort((a, b) => a.position - b.position)
    .forEach((option) => {
      const choice = toChoice(option);
      if (choice) catalog[KIND_TO_GROUP[option.kind]].push(choice);
    });

  const complete =
    catalog.types.length > 0 &&
    catalog.complexities.length > 0 &&
    catalog.delays.length > 0;

  return complete ? catalog : null;
}

export const defaultChoice = (choices: QuoteChoice[]): string =>
  (choices.find((choice) => choice.multiplier === 1) ?? choices[0])?.code ?? '';
