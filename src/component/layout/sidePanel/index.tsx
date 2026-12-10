'use client';

import Menu from '@/component/layout/menu';
import { useI18n } from '@/i18n/i18nContext';
import { Link } from '@/types/api/link.type';
import Footer from '../footer';
import './style.css';

export type SocialLinks = {
  github: Link | null;
  linkedin: Link | null;
};

type SidePanelProps = {
  links: SocialLinks;
  openMenu?: boolean;
};

export default function SidePanel(props: SidePanelProps) {
  const { t, tList } = useI18n();

  return (
    <div className={`side-panel ${props.openMenu ? 'opened' : ''}`}>
      <div className="informations">
        <h1>Maengdok</h1>
        <h2>
          Axel Baldocchi{' '}
          <sup className="pronunciation">
            <span>/[</span>
            {t('header.pronounciation')}
            <span>]/</span>
          </sup>
        </h2>
        <div className="titles">
          {tList('header.title').map((paragraph: string, index: number) => (
            <span key={index}>{paragraph}</span>
          ))}
        </div>
      </div>

      <Menu />
      <Footer links={props.links} />
    </div>
  );
}
