'use client';

import type { ReactNode } from 'react';
import { LocaleType } from '@/types/i18n/locale.type';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from './navigation';

type I18nContextValue = {
  locale: LocaleType;
  setLocale: (locale: LocaleType) => void;
  t: (key: string) => string;
  tList: (key: string) => string[];
  tRich: (key: string) => ReactNode;
};

export function useI18n(): I18nContextValue {
  const locale = useLocale() as LocaleType;
  const messages = useTranslations();
  const router = useRouter();
  const pathname = usePathname();

  const t = (key: string): string => {
    const value = messages.raw(key);
    return typeof value === 'string' ? value : key;
  };

  const tList = (key: string): string[] => {
    const value = messages.raw(key);
    if (Array.isArray(value)) {
      return value.filter((v): v is string => typeof v === 'string');
    }
    return [t(key)];
  };

  const tRich = (key: string): ReactNode =>
    messages.rich(key, {
      p: (chunks) => <p>{chunks}</p>,
      strong: (chunks) => <strong>{chunks}</strong>,
      span: (chunks) => <span>{chunks}</span>,
      ul: (chunks) => <ul>{chunks}</ul>,
      li: (chunks) => <li>{chunks}</li>,
    });

  const setLocale = (next: LocaleType) => {
    router.replace(pathname, { locale: next });
  };

  return { locale, setLocale, t, tList, tRich };
}
