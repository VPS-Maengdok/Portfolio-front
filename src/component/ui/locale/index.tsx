'use client';

import Icon, { IconName } from '@/component/ui/icon';
import { useI18n } from '@/i18n/i18nContext';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { LocaleType } from '@/types/i18n/locale.type';
import { useState } from 'react';
import './style.css';

const labels: Record<LocaleType, string> = {
  fr: 'Français',
  en: 'English',
  ko: '한국어',
};

export default function Locale() {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // The selected language comes first, the others follow.
  const ordered: LocaleType[] = [
    locale,
    ...routing.locales.filter((l) => l !== locale),
  ];
  const visible = isOpen ? ordered : [locale];

  return (
    <nav
      className={`locale-icons ${isOpen ? 'opened' : 'closed'}`}
      aria-label={t('a11y.languages')}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <div className="locale-list">
        {visible.map((l) => (
          <Link
            key={l}
            href={pathname}
            locale={l}
            lang={l}
            hrefLang={l}
            aria-label={labels[l]}
            aria-current={l === locale ? 'true' : undefined}
            className="locale-link"
          >
            <Icon
              className={`locale-icon ${l === locale ? 'selected' : ''}`}
              name={`${l}Icon` as IconName}
              size={30}
            />
          </Link>
        ))}
      </div>
    </nav>
  );
}
