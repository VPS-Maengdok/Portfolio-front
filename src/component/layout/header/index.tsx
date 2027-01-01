'use client';

import Container from '@/component/ui/container';
import LocaleSwitcher from '@/component/ui/localeSwitcher';
import ThemeToggle from '@/component/ui/themeToggle';
import { useI18n } from '@/i18n/i18nContext';
import { Link, usePathname } from '@/i18n/navigation';
import { MouseEvent, useEffect, useRef, useSyncExternalStore } from 'react';
import './style.css';

type HeaderProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const NAV_ITEMS = [
  { href: '/', key: 'home' },
  { href: '/projects', key: 'projects' },
  { href: '/services', key: 'services' },
  { href: '/resume', key: 'resume' },
  { href: '/quote', key: 'quote' },
] as const;

const DESKTOP_QUERY = '(min-width: 64rem)';

const subscribeNothing = () => () => {};

const isCurrent = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname.startsWith(href);

export default function Header({ open, onOpenChange }: HeaderProps) {
  const { t } = useI18n();
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const ready = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (open) menu.current?.querySelector<HTMLElement>('nav a')?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      onOpenChange(false);
      button.current?.focus();
    };
    document.addEventListener('keydown', closeOnEscape);
    const media = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) onOpenChange(false);
    };
    const closeOnOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) onOpenChange(false);
    };
    media.addEventListener('change', closeOnDesktop);
    document.addEventListener('pointerdown', closeOnOutside);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      media.removeEventListener('change', closeOnDesktop);
      document.removeEventListener('pointerdown', closeOnOutside);
    };
  }, [open, onOpenChange]);

  const onMenuClick = (event: MouseEvent) => {
    if (!open || !(event.target as Element).closest('a')) return;
    onOpenChange(false);
    button.current?.focus();
  };

  return (
    <header
      ref={header}
      className="site-header"
      data-ready={ready ? '' : undefined}
      data-open={open ? '' : undefined}
    >
      <Container className="site-header-bar">
        <Link
          href="/"
          className="site-brand"
          aria-label={t('shell.brand.label')}
          aria-current={pathname === '/' ? 'page' : undefined}
        >
          {t('shell.brand.name')}<span aria-hidden="true">{'.'}</span>
        </Link>
        <button
          ref={button}
          type="button"
          className="site-menu-button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={t(open ? 'a11y.closeMenu' : 'a11y.openMenu')}
          onClick={() => onOpenChange(!open)}
        >
          <span className="site-menu-icon" aria-hidden="true" />
          <span>{t('shell.nav.menu')}</span>
        </button>
        <div
          id="site-menu"
          ref={menu}
          className="site-menu"
          onClick={onMenuClick}
        >
          <nav className="site-nav" aria-label={t('shell.nav.label')}>
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={
                      isCurrent(pathname, item.href) ? 'page' : undefined
                    }
                  >
                    {t(`shell.nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-controls">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </Container>
    </header>
  );
}
