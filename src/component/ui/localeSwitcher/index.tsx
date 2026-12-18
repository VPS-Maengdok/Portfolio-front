'use client';

import { useI18n } from '@/i18n/i18nContext';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import './style.css';

export default function LocaleSwitcher({ label }: { label?: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();

  return (
    <nav className="locale-switcher" aria-label={label ?? t('shell.locale.label')}>
      <ul>
        {routing.locales.map((code) => (
          <li key={code}>
            <Link
              href={pathname}
              locale={code}
              lang={code}
              hrefLang={code}
              aria-label={t(`shell.locale.labels.${code}`)}
              aria-current={code === locale ? 'true' : undefined}
            >
              <span aria-hidden="true">{code.toUpperCase()}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
