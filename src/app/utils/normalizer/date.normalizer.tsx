import { LocaleType } from '@/types/i18n/locale.type';

const localeFormat = {
  fr: 'fr-FR',
  en: 'en-US',
  ko: 'ko-KR',
};

export const normalizeDate = (
  date: string | null,
  locale: LocaleType = 'fr',
): string => {
  const d = new Date(date ?? '');

  return new Intl.DateTimeFormat(localeFormat[locale], {
    month: 'short',
    year: 'numeric',
  }).format(d);
};
