'use client';

import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import Badge from '@/component/ui/badge';
import Container from '@/component/ui/container';
import Icon, { isIconName } from '@/component/ui/icon';
import { useTranslations } from 'next-intl';
import { Link, LinkI18n } from '@/types/api/link.type';
import './style.css';

export type SocialLinks = {
  github: Link | null;
  linkedin: Link | null;
};

function SocialLink({ link }: { link: Link | null }) {
  const href = safeHref(link?.url);
  if (!link || !href) return null;
  const label = normalizeTranslations<LinkI18n>(link.i18n)[0]?.label;

  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {isIconName(link.icon) && <Icon name={link.icon} size={20} />}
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
  const t = useTranslations('shell');
  const hasSocialLinks = Boolean(safeHref(links.github?.url) || safeHref(links.linkedin?.url));

  return (
    <footer className="site-footer" inert={inert}>
      <Container className="site-footer-bar">
        <p className="site-footer-copyright">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
        <Badge tone="support" className="site-footer-availability">
          <span className="site-footer-dot" aria-hidden="true" />
          {t('availability.label')}
        </Badge>
        {hasSocialLinks ? (
          <nav aria-label={t('footer.socialLabel')}>
            <ul className="site-footer-social">
              <SocialLink link={links.github} />
              <SocialLink link={links.linkedin} />
            </ul>
          </nav>
        ) : null}
      </Container>
    </footer>
  );
}
