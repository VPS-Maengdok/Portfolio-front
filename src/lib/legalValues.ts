export const LEGAL_UPDATED_AT = 'TO_BE_SET_AT_RELEASE';

export const LEGAL_VALUES = {
  publisherName: 'Axel Baldocchi',
  pseudonym: 'Maengdok',
  tradeName: 'Maengdok',
  siret: '992 131 078 00022',
  siren: '992 131 078',
  ape: '62.01Z',
  address: '5 rue des Doucettes, 95140 Garges-lès-Gonesse',
  email: 'contact@maengdok.fr',
  phone: '+33 6 19 02 49 93',
  creationDate: '2025-10-01',
  registrationDate: '2026-06-04',
  hostName: 'OVH SAS',
  hostCapital: '50 000 000 euros',
  hostRcs: 'RCS Lille Métropole 424 761 419 00045',
  hostAddress: '2 rue Kellermann, 59100 Roubaix',
  hostPhone: '+33 9 72 10 10 07',
  updatedAt: LEGAL_UPDATED_AT,
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export const mailtoHref = (email: string) => `mailto:${email}`;

export function formatLegalDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .formatToParts(new Date(iso))
    .map((part) =>
      locale === 'fr' && part.type === 'day' && part.value === '1'
        ? '1er'
        : part.value,
    )
    .join('');
}
