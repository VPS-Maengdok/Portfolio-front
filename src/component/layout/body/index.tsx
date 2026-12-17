'use client';

import { useMenuControl, useMenuVisibility } from '@/app/clientLayout';
import { useIsMobileScreen } from '@/app/hooks/useIsMobileScreen';
import Icon, { IconName } from '@/component/ui/icon';
import { useI18n } from '@/i18n/i18nContext';
import { ReactNode } from 'react';
import './style.css';

export default function Body({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const isMobileScreen = useIsMobileScreen();
  const setOpenMenu = useMenuControl();
  const isMenuOpen = useMenuVisibility();

  return (
    <main id="main" className="body" tabIndex={-1}>
      {isMenuOpen && isMobileScreen && (
        <button
          type="button"
          className="body-overlay"
          aria-label={t('a11y.closeMenu')}
          onClick={() => setOpenMenu(false)}
        />
      )}
      {isMobileScreen && (
        <button
          type="button"
          className="hamburger-button"
          aria-label={t('a11y.openMenu')}
          aria-expanded={isMenuOpen}
          onClick={() => setOpenMenu(true)}
        >
          <Icon
            name={`MenuIcon` as IconName}
            className="icon hamburger-menu"
            size={30}
            fill="var(--highlight)"
          />
        </button>
      )}
      {children}
    </main>
  );
}
