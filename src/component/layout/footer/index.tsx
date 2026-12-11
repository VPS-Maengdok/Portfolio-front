import Icon from '@/component/ui/icon';
import Locale from '@/component/ui/locale';
import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { Link, LinkI18n } from '@/types/api/link.type';
import type { SocialLinks } from '../sidePanel';
import './style.css';

function SocialLink({ link, name }: { link: Link | null; name: string }) {
  if (!link) return null;

  const label =
    normalizeTranslations<LinkI18n>(link.i18n)[0]?.label ?? name;

  return (
    <a
      href={link.url ?? undefined}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <Icon className={`footer-${name}-icon`} name={link.icon} size={30} />
    </a>
  );
}

export default function Footer({ links }: { links: SocialLinks }) {
  return (
    <footer className="footer">
      <div className="footer-github-icon-container">
        <SocialLink link={links.github} name="github" />
      </div>
      <div className="footer-linkedin-icon-container">
        <SocialLink link={links.linkedin} name="linkedin" />
      </div>
      <Locale />
    </footer>
  );
}
