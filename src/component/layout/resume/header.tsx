import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { composeContractBadge } from '@/app/utils/resume/contractBadge';
import { safeHref } from '@/app/utils/url/safeHref.mjs';
import { Curriculum } from '@/types/api/curriculum.type';
import { Link } from '@/types/api/link.type';
import { getTranslations } from 'next-intl/server';
import Pill from './pill';
import PrintButton from './printButton';

type ResumeHeaderProps = {
  locale: string;
  curriculum: Curriculum;
  links: Link[];
};

export default async function ResumeHeader({
  locale,
  curriculum,
  links,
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

  return (
    <header>
      {place ? (
        <p className="mb-4 text-eyebrow font-medium uppercase tracking-label text-highlight">
          {place}
        </p>
      ) : null}
      <h1 className="mb-[0.4rem] mt-[0.2rem] font-display text-[length:clamp(2.6rem,6vw,4.4rem)] font-medium leading-[1.1] [&:lang(ko)]:leading-[1.3] print:text-[26pt]">
        {fullName}
      </h1>
      <p className="mb-4 font-display text-[1.5rem] font-medium italic leading-normal text-highlight [&:lang(ko)]:not-italic print:text-[13pt]">
        {jobTitle}
      </p>
      <p className="mb-4 mt-[1.4rem] flex flex-wrap gap-2">
        <Pill tone="on">
          {composeContractBadge(curriculum, t('contract.openToFreelance')) ??
            shell('availability.label')}
        </Pill>
      </p>
      {links.length > 0 ? (
        <ul
          aria-label={t('links')}
          className="mt-[1.2rem] flex flex-wrap gap-[1.2rem]"
        >
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={safeHref(link.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg underline decoration-highlight underline-offset-4"
              >
                {normalizeTranslations(link.i18n)[0]?.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-[1.4rem] print:hidden">
        <PrintButton label={t('print')} />
      </div>
    </header>
  );
}
