'use client';

import { useMenuControl } from '@/app/clientLayout';
import { useI18n } from '@/i18n/i18nContext';
import { Link, usePathname } from '@/i18n/navigation';
import { TranslateFn } from '@/types/i18n/translate.type';
import { JSX } from 'react';
import './style.css';

type MenuItems = 'me' | 'projects' | 'resume';

const items: { key: MenuItems; href: string; label: string; selected: string }[] =
  [
    { key: 'me', href: '/', label: 'menu.whoAmI', selected: 'menu.whoAmISelected' },
    {
      key: 'projects',
      href: '/projects',
      label: 'menu.projects',
      selected: 'menu.projectsSelected',
    },
    {
      key: 'resume',
      href: '/resume',
      label: 'menu.resume',
      selected: 'menu.resumeSelected',
    },
  ];

const currentItem = (pathname: string): MenuItems => {
  if (pathname.startsWith('/projects')) return 'projects';
  if (pathname.startsWith('/resume')) return 'resume';
  return 'me';
};

const formatTitle = (
  t: TranslateFn,
  translation: string,
  index: number,
  isSelected: boolean = false,
): JSX.Element => {
  return (
    <>
      <span className={`left-bracket ${isSelected ? 'selected' : ''}`}>[</span>
      <span className="index">{index}</span>
      <span className={`right-bracket ${isSelected ? 'selected' : ''}`}>]</span>
      <span className={`sep ${isSelected ? 'selected' : ''}`}>{'=>'}</span>
      {isSelected ? (
        <>
          <span className="functionStart">{'$'}</span>
          <span className="text">{t(translation)}</span>
          <span className="functionEnd">{'();'}</span>
        </>
      ) : (
        <span className="text">{t(translation)}</span>
      )}
    </>
  );
};

export default function Menu() {
  const { t } = useI18n();
  const pathname = usePathname();
  const setOpenMenu = useMenuControl();
  const selected = currentItem(pathname);

  return (
    <nav className="menu" aria-label={t('a11y.mainMenu')}>
      {items.map((item, index) => {
        const isSelected = selected === item.key;
        return (
          <h2 key={item.key} className={isSelected ? 'selected' : ''}>
            <Link
              href={item.href}
              aria-current={isSelected ? 'page' : undefined}
              onClick={() => setOpenMenu(false)}
            >
              {formatTitle(
                t,
                isSelected ? item.selected : item.label,
                index,
                isSelected,
              )}
            </Link>
          </h2>
        );
      })}
    </nav>
  );
}
