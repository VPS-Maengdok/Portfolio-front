export type EmptyI18n = never[];

export type I18n = {
  id: number;
  label: string | null;
  locale: number;
};

export type I18nSlug = I18n & {
  slug?: string | null;
};
