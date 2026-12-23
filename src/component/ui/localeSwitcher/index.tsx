'use client';

import { useI18n } from '@/i18n/i18nContext';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { useEffect, useRef } from 'react';
import './style.css';

let pendingFocus: string | null = null;

export default function LocaleSwitcher({ label }: { label?: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (pendingFocus !== locale) return;
    pendingFocus = null;
    list.current
      ?.querySelector<HTMLElement>('[aria-current="true"]')
      ?.focus({ preventScroll: true });
  }, [locale]);

  return (
    <nav className="locale-switcher" aria-label={label ?? t('shell.locale.label')}>
      <ul ref={list}>
        {routing.locales.map((code) => (
          <li key={code}>
            <Link
              href={pathname}
              locale={code}
              lang={code}
              hrefLang={code}
              scroll={false}
              aria-label={t(`shell.locale.labels.${code}`)}
              aria-current={code === locale ? 'true' : undefined}
              onClick={() => {
                if (code !== locale) pendingFocus = code;
              }}
            >
              <span aria-hidden="true">{code.toUpperCase()}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
