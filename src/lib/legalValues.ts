export const LEGAL_UPDATED_AT = 'TO_BE_SET_AT_RELEASE';

export const LEGAL_VALUES = {
  publisherName: 'Axel Baldocchi',
  pseudonym: 'Maengdok',
  tradeName: 'Maengdok',
  controllerName: 'Axel Baldocchi (Maengdok)',
  siret: '992 131 078 00022',
  ape: '62.01Z',
  address: '5 rue des Doucettes, 95140 Garges-les-Gonesse',
  email: 'maengdok@outlook.com',
  phone: '+33 6 19 02 49 93',
  hostName: 'OVH SAS',
  hostCity: 'Roubaix',
  hostCapital: '50 000 000 euros',
  hostRcs: 'RCS Lille Métropole 424 761 419 00045',
  hostAddress: '2 rue Kellermann, 59100 Roubaix',
  hostPhone: '+33 9 72 10 10 07',
  authorityName: 'CNIL',
  updatedAt: LEGAL_UPDATED_AT,
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export const mailtoHref = (email: string) => `mailto:${email}`;
