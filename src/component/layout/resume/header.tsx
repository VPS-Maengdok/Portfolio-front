import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { safeHref } from '@/app/utils/url/safeHref.mjs';
import Badge from '@/component/ui/badge';
import Icon, { isIconName } from '@/component/ui/icon';
import { Curriculum } from '@/types/api/curriculum.type';
import { getTranslations } from 'next-intl/server';

type ResumeHeaderProps = {
  locale: string;
  curriculum: Curriculum;
};

export default async function ResumeHeader({
  locale,
  curriculum,
}: ResumeHeaderProps) {
  const t = await getTranslations({ locale, namespace: 'resume' });
  const shell = await getTranslations({ locale, namespace: 'shell' });
  const meta = await getTranslations({ locale, namespace: 'meta' });

  const jobTitle =
    normalizeTranslations(curriculum.i18n)[0]?.label ?? meta('jobTitle');
  const fullName =
    `${curriculum.firstname ?? ''} ${curriculum.lastname ?? ''}`.trim() ||
    shell('brand.name');
  const country = normalizeTranslations(curriculum.location?.i18n)[0]?.label;
  const place = [curriculum.city, country].filter(Boolean).join(', ');
  const links = curriculum.link.filter((link) => safeHref(link.url));

  return (
    <header className="flex flex-col gap-4">
      {place ? (
        <p className="text-eyebrow font-medium uppercase tracking-label text-support">
          {place}
        </p>
      ) : null}
      <h1 className="font-display text-display">{fullName}</h1>
      <p className="font-display text-heading-3 italic text-highlight [&:lang(ko)]:not-italic">
        {jobTitle}
      </p>
      <div>
        <Badge tone="support">{shell('availability.label')}</Badge>
      </div>
      {links.length > 0 ? (
        <ul aria-label={t('links')} className="flex flex-wrap gap-x-6 gap-y-1">
          {links.map((link) => {
            const label = normalizeTranslations(link.i18n)[0]?.label;
            return (
              <li key={link.id}>
                <a
                  href={safeHref(link.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-fg underline decoration-highlight underline-offset-4 hover:text-accent"
                >
                  {isIconName(link.icon) ? (
                    <Icon name={link.icon} size={20} />
                  ) : null}
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      ) : null}
    </header>
  );
}
