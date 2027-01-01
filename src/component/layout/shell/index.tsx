'use client';

import Header from '@/component/layout/header';
import SiteFooter from '@/component/layout/siteFooter';
import type { SocialLinks } from '@/component/layout/siteFooter';
import { useI18n } from '@/i18n/i18nContext';
import { ReactNode, useState } from 'react';
import './style.css';

type ShellProps = {
  children: ReactNode;
  links: SocialLinks;
  year: number;
};

export default function Shell({ children, links, year }: ShellProps) {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  return (
    <div className="shell">
      <a className="skip-link" href="#main" inert={menuOpen}>
        {t('a11y.skipToContent')}
      </a>
      <Header open={menuOpen} onOpenChange={setMenuOpen} />
      <main id="main" className="shell-main" tabIndex={-1} inert={menuOpen}>
        {children}
      </main>
      <SiteFooter links={links} year={year} inert={menuOpen} />
    </div>
  );
}
