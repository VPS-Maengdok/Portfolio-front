export const ILLUSTRATION_SPRITE = '/illustration/creatures.svg';

export const ILLUSTRATIONS = [
  'nine-tailed-fox',
  'goblin',
  'guardian-lion',
  'three-legged-crow',
  'phoenix',
  'white-tiger',
] as const;

export type IllustrationName = (typeof ILLUSTRATIONS)[number];

export const ILLUSTRATION_SLOTS = {
  hero: { name: 'nine-tailed-fox', size: 320 },
  card: { name: 'white-tiger', size: 96 },
  notFound: { name: 'guardian-lion', size: 240 },
  serverError: { name: 'goblin', size: 240 },
  loading: { name: 'three-legged-crow', size: 240 },
} as const satisfies Record<string, { name: IllustrationName; size: number }>;

export type IllustrationSlot = keyof typeof ILLUSTRATION_SLOTS;
