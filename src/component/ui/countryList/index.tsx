import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { Curriculum } from '@/types/api/curriculum.type';

type CountryListProps = {
  countries: Curriculum['expectedCountry'];
};

export default function CountryList({ countries }: CountryListProps) {
  const items = countries.flatMap((country) =>
    normalizeTranslations(country.i18n).map((i18n) => ({
      id: `${country.id}-${i18n.locale}`,
      label: i18n.label,
      visa: country.visaTypeLabel?.trim() || null,
    })),
  );

  return items.map((item, index) => (
    <span key={item.id}>
      {index > 0 ? ', ' : null}
      {item.label}
      {item.visa ? (
        <small className="text-fg-muted">{` (${item.visa})`}</small>
      ) : null}
    </span>
  ));
}
