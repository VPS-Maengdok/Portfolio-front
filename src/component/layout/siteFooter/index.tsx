'use client';

import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import Badge from '@/component/ui/badge';
import Container from '@/component/ui/container';
import Icon from '@/component/ui/icon';
import { useI18n } from '@/i18n/i18nContext';
import { Link, LinkI18n } from '@/types/api/link.type';
import './style.css';

export type SocialLinks = {
  github: Link | null;
  linkedin: Link | null;
};

function SocialLink({ link }: { link: Link | null }) {
  if (!link?.url) return null;
  const label = normalizeTranslations<LinkI18n>(link.i18n)[0]?.label;

  return (
    <li>
      <a href={link.url} target="_blank" rel="noopener noreferrer">
        <Icon name={link.icon} size={20} />
        <span>{label}</span>
      </a>
    </li>
  );
}

export default function SiteFooter({
  links,
  inert,
}: {
  links: SocialLinks;
  inert?: boolean;
}) {
  const { t } = useI18n();

  return (
    <footer className="site-footer" inert={inert}>
      <Container className="site-footer-bar">
        <p className="site-footer-copyright">{t('shell.footer.copyright')}</p>
        <Badge tone="support" className="site-footer-availability">
          <span className="site-footer-dot" aria-hidden="true" />
          {t('shell.availability.label')}
        </Badge>
        <nav aria-label={t('shell.footer.socialLabel')}>
          <ul className="site-footer-social">
            <SocialLink link={links.github} />
            <SocialLink link={links.linkedin} />
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
