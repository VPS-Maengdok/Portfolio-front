'use client';

import { useLocalePaths } from '@/app/utils/localeAlternates/store';
import { useI18n } from '@/i18n/i18nContext';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { useEffect, useRef } from 'react';
import './style.css';

const FOCUS_INTENT_TTL_MS = 3000;

let pendingFocus: { locale: string; armedAt: number } | null = null;

export default function LocaleSwitcher({ label }: { label?: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const localePaths = useLocalePaths();
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const intent = pendingFocus;
    pendingFocus = null;
    if (
      !intent ||
      intent.locale !== locale ||
      Date.now() - intent.armedAt > FOCUS_INTENT_TTL_MS
    ) {
      return;
    }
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
              href={localePaths?.[code] ?? pathname}
              locale={code}
              lang={code}
              hrefLang={code}
              scroll={false}
              aria-label={t(`shell.locale.labels.${code}`)}
              aria-current={code === locale ? 'true' : undefined}
              onClick={(event) => {
                const isPlainClick =
                  event.button === 0 &&
                  !event.ctrlKey &&
                  !event.metaKey &&
                  !event.shiftKey &&
                  !event.altKey &&
                  !event.defaultPrevented;
                pendingFocus =
                  isPlainClick && code !== locale
                    ? { locale: code, armedAt: Date.now() }
                    : null;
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
