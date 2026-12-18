import Badge from '@/component/ui/badge';
import Button from '@/component/ui/button';
import Container from '@/component/ui/container';
import IllustrationFrame from '@/component/ui/illustrationFrame';
import Panel from '@/component/ui/panel';
import Rule from '@/component/ui/rule';
import SectionHeading from '@/component/ui/sectionHeading';
import TextLink from '@/component/ui/textLink';
import ThemeToggle from '@/component/ui/themeToggle';
import { ILLUSTRATIONS } from '@/lib/illustration';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import SampleForm from './sampleForm';

const SWATCHES = [
  { key: 'canvas', className: 'bg-canvas' },
  { key: 'surface', className: 'bg-surface' },
  { key: 'raised', className: 'bg-surface-raised' },
  { key: 'accent', className: 'bg-accent' },
  { key: 'support', className: 'bg-support' },
  { key: 'highlight', className: 'bg-highlight' },
] as const;

const BADGE_TONES = ['neutral', 'accent', 'support', 'highlight'] as const;

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6">
      <h2 id={id} className="font-display text-heading-2">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function Styleguide({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'styleguide' });

  return (
    <Container as="div" className="flex flex-col gap-16 py-10">
      <SectionHeading level={1} eyebrow={t('eyebrow')} lead={t('lead')}>
        {t('title')}
      </SectionHeading>

      <Block id="sg-themes" title={t('sections.themes')}>
        <ThemeToggle />
      </Block>

      <Block id="sg-colors" title={t('sections.colors')}>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {SWATCHES.map(({ key, className }) => (
            <li key={key} className="flex flex-col gap-2">
              <span aria-hidden="true" className={`h-16 rounded-md border border-border-strong ${className}`} />
              <span className="text-caption text-fg-muted">{t(`tokens.${key}`)}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="sg-type" title={t('sections.type')}>
        <div className="flex flex-col gap-4">
          <p className="font-display text-display">{t('type.display')}</p>
          <p className="font-display text-heading-1 font-bold">{t('type.h1')}</p>
          <p className="font-display text-heading-2 font-bold">{t('type.h2')}</p>
          <p className="font-display text-heading-3 font-bold">{t('type.h3')}</p>
          <p className="text-lead text-fg-muted">{t('type.lead')}</p>
          <p className="text-body">{t('type.body')}</p>
          <p className="text-caption text-fg-muted">{t('type.caption')}</p>
        </div>
      </Block>

      <Block id="sg-buttons" title={t('sections.buttons')}>
        <div className="flex flex-wrap gap-3">
          <Button>{t('buttons.primary')}</Button>
          <Button variant="secondary">{t('buttons.secondary')}</Button>
          <Button variant="ghost">{t('buttons.ghost')}</Button>
          <Button disabled>{t('buttons.disabled')}</Button>
          <Button href="/styleguide" variant="secondary">
            {t('buttons.link')}
          </Button>
        </div>
        <p className="flex flex-wrap gap-4">
          <TextLink href="/styleguide">{t('buttons.link')}</TextLink>
          <TextLink href="https://github.com/Maengdok" external>
            {t('buttons.external')}
          </TextLink>
        </p>
      </Block>

      <Block id="sg-badges" title={t('sections.badges')}>
        <ul className="flex flex-wrap gap-3">
          {BADGE_TONES.map((tone) => (
            <li key={tone}>
              <Badge tone={tone}>{t(`badges.${tone}`)}</Badge>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="sg-cards" title={t('sections.cards')}>
        <div className="grid gap-4 md:grid-cols-3">
          <Panel>
            <h3 className="font-display text-heading-3">{t('cards.title')}</h3>
            <p className="text-fg-muted">{t('cards.text')}</p>
          </Panel>
          <Panel tone="raised">
            <h3 className="font-display text-heading-3">{t('cards.raised')}</h3>
            <p className="text-fg-muted">{t('cards.text')}</p>
          </Panel>
          <Panel interactive>
            <h3 className="font-display text-heading-3">
              <TextLink href="/styleguide" className="card-stretched-link text-fg no-underline">
                {t('cards.interactive')}
              </TextLink>
            </h3>
            <p className="text-fg-muted">{t('cards.text')}</p>
          </Panel>
        </div>
      </Block>

      <Block id="sg-illustrations" title={t('sections.illustrations')}>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {ILLUSTRATIONS.map((name) => (
            <li key={name}>
              <IllustrationFrame name={name} glyph={t('illustrations.glyph')} />
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="flex flex-col gap-4">
          <span className="pattern pattern-band" />
          <span className="pattern pattern-wave" />
        </div>
      </Block>

      <Block id="sg-rule" title={t('sections.rule')}>
        <Rule />
        <p className="text-caption text-fg-muted">{t('rule.caption')}</p>
      </Block>

      <Block id="sg-form" title={t('sections.forms')}>
        <SampleForm />
      </Block>
    </Container>
  );
}
