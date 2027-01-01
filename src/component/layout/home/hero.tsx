import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { safeHref } from '@/app/utils/url/safeHref.mjs';
import Badge from '@/component/ui/badge';
import Button from '@/component/ui/button';
import Container from '@/component/ui/container';
import Icon, { isIconName } from '@/component/ui/icon';
import Illustration from '@/component/ui/illustration';
import TextLink from '@/component/ui/textLink';
import Watermark from '@/component/ui/watermark';
import { Curriculum } from '@/types/api/curriculum.type';
import { getTranslations } from 'next-intl/server';

type HeroProps = {
  locale: string;
  curriculum: Curriculum | null;
};

export default async function Hero({ locale, curriculum }: HeroProps) {
  const t = await getTranslations({ locale, namespace: 'home.hero' });
  const shell = await getTranslations({ locale, namespace: 'shell' });
  const meta = await getTranslations({ locale, namespace: 'meta' });

  const jobTitle =
    normalizeTranslations(curriculum?.i18n)[0]?.label ?? meta('jobTitle');
  const fullName = curriculum
    ? `${curriculum.firstname ?? ''} ${curriculum.lastname ?? ''}`.trim()
    : shell('brand.name');
  const country = normalizeTranslations(curriculum?.location?.i18n)[0]?.label;
  const place = [curriculum?.city, country].filter(Boolean).join(', ');
  const links = (curriculum?.link ?? []).filter((link) => safeHref(link.url));

  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative overflow-hidden py-12 md:py-24"
    >
      <Watermark glyph={t('watermark')} />
      <Container className="relative grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-12">
        <div className="flex flex-col gap-6">
          {place ? (
            <p className="text-eyebrow font-medium uppercase tracking-label text-support">
              {place}
            </p>
          ) : null}
          <h1
            id="home-hero-title"
            className="font-display text-[length:clamp(2.8rem,7vw,5.4rem)] leading-[1.1] [&:lang(ko)]:leading-[1.3]"
          >
            {jobTitle},{' '}
            <em className="text-highlight">{`${fullName}.`}</em>
          </h1>
          <p className="max-w-prose text-lead text-fg-muted">{t('lead')}</p>
          <div>
            <Badge tone={curriculum ? 'support' : 'neutral'}>
              {curriculum ? shell('availability.label') : t('unavailable')}
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button href="/quote">{t('ctaEstimate')}</Button>
            <Button href="/projects" variant="secondary">
              {t('ctaProjects')}
            </Button>
            <TextLink
              href="/quote?type=question"
              className="inline-flex min-h-11 items-center"
            >
              {t('ctaQuestion')}
            </TextLink>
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
        </div>
        <figure className="relative mx-auto flex w-full max-w-sm flex-col gap-3 border border-highlight bg-surface p-5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 border border-border"
          />
          <Illustration
            slot="hero"
            label={t('creature')}
            className="relative mx-auto aspect-medallion h-auto w-60 max-w-full text-illustration-ink"
          />
          <figcaption className="relative text-center italic text-fg-muted">
            {t('caption')}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
