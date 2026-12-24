const formatDate = (value: string | null, locale: string): string => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
  }).format(date);
};

export const formatPeriod = (
  start: string | null,
  end: string | null,
  ongoing: boolean,
  ongoingLabel: string,
  locale: string,
): string => {
  const from = formatDate(start, locale);
  const to = end ? formatDate(end, locale) : ongoing ? ongoingLabel : '';
  return [from, to].filter(Boolean).join(' – ');
};
