'use client';

import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import Badge from '@/component/ui/badge';
import Container from '@/component/ui/container';
import Icon, { isIconName } from '@/component/ui/icon';
import { Link as LocalizedLink } from '@/i18n/navigation';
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

const LEGAL_LINKS = [
  { href: '/legal-notice', key: 'legal' },
  { href: '/privacy', key: 'privacy' },
  { href: '/privacy#audience', key: 'audience' },
] as const;

export default function SiteFooter({
  links,
  year,
  inert,
}: {
  links: SocialLinks;
  year: number;
  inert?: boolean;
}) {
  const t = useTranslations('shell');
  const hasSocialLinks = Boolean(safeHref(links.github?.url) || safeHref(links.linkedin?.url));

  return (
    <footer className="site-footer" inert={inert}>
      <Container className="site-footer-bar">
        <p className="site-footer-copyright">{t('footer.copyright', { year })}</p>
        <Badge tone="support" className="site-footer-availability">
          <span className="site-footer-dot" aria-hidden="true" />
          {t('availability.label')}
        </Badge>
        <div className="site-footer-groups">
          <ul className="site-footer-list">
            <li>
              <LocalizedLink href="/quote?type=question" className="site-footer-link">
                {t('footer.question')}
              </LocalizedLink>
            </li>
          </ul>
          <nav aria-label={t('footer.legalLabel')}>
            <ul className="site-footer-list">
              {LEGAL_LINKS.map((item) => (
                <li key={item.key}>
                  <LocalizedLink href={item.href} className="site-footer-link">
                    {t(`footer.${item.key}`)}
                  </LocalizedLink>
                </li>
              ))}
            </ul>
          </nav>
          {hasSocialLinks ? (
            <nav aria-label={t('footer.socialLabel')}>
              <ul className="site-footer-list">
                <SocialLink link={links.github} />
                <SocialLink link={links.linkedin} />
              </ul>
            </nav>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
