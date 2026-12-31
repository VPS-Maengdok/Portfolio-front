import Container from '@/component/ui/container';
import ExampleBadge from '@/component/ui/exampleBadge';
import Rule from '@/component/ui/rule';
import SectionHeading from '@/component/ui/sectionHeading';
import { SECTION_TITLE_CLASS } from '@/component/ui/sectionHeading/titleClass';
import {
  formatEuros,
  formatMultiplier,
  OptionContent,
  optionContents,
} from '@/lib/catalog';
import { ServiceOption } from '@/types/api/serviceOption.type';
import { getTranslations } from 'next-intl/server';
import ServicesEmpty from './empty';
import ServicesUnavailable from './unavailable';

type OptionsProps = {
  locale: string;
  options: ServiceOption[] | null;
};

type OptionListProps = {
  title: string;
  rows: { id: number; label: string; value: string }[];
};

function OptionList({ title, rows }: OptionListProps) {
  if (rows.length === 0) return null;

  return (
    <div>
      <h3 className="mb-[1.2rem] font-display text-[1.9rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]">
        {title}
      </h3>
      <ul role="list" className="m-0 list-none p-0">
        {rows.map((row) => (
          <li
            key={row.id}
            className="flex justify-between gap-4 border-b border-border py-[0.6rem] text-fg-muted first:border-t"
          >
            <span>{row.label}</span>
            <b className="font-medium whitespace-nowrap text-fg">{row.value}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Options({ locale, options }: OptionsProps) {
  const t = await getTranslations({ locale, namespace: 'services' });
  const nav = await getTranslations({ locale, namespace: 'shell.nav' });

  const contents: OptionContent[] = optionContents(options ?? []);
  const features = contents.filter(
    ({ option }) => option.kind === 'feature' && option.price !== null,
  );
  const modifiers = contents.filter(
    ({ option }) =>
      (option.kind === 'complexity' || option.kind === 'delay') &&
      option.multiplier !== null,
  );

  const isEmpty = features.length + modifiers.length === 0;

  const isExample = [...features, ...modifiers].some(
    ({ option }) => option.isExample,
  );

  return (
    <>
      <Rule />
      <section
        aria-labelledby="services-options-title"
        className="relative overflow-hidden bg-surface py-16 md:py-24"
      >
        <Container className="relative flex flex-col gap-10">
          <SectionHeading
            id="services-options-title" titleClassName={SECTION_TITLE_CLASS}
            eyebrow={
              <>
                {`02 – ${nav('services')}`}
                {isExample ? <ExampleBadge label={t('example')} /> : null}
              </>
            }
          >
            {t('optionsTitle')}
          </SectionHeading>
          {options === null ? (
            <ServicesUnavailable locale={locale} />
          ) : isEmpty ? (
            <ServicesEmpty locale={locale} kind="options" />
          ) : (
            <div className="grid gap-10 steps-five:grid-cols-2 steps-five:gap-16">
              <OptionList
                title={t('optionsFeatures')}
                rows={features.map(({ option, label }) => ({
                  id: option.id,
                  label,
                  value: t('addPrice', {
                    price: formatEuros(locale, option.price ?? 0),
                  }),
                }))}
              />
              <OptionList
                title={t('optionsModifiers')}
                rows={modifiers.map(({ option, label }) => ({
                  id: option.id,
                  label,
                  value: t('multiplier', {
                    value: formatMultiplier(locale, option.multiplier ?? 1),
                  }),
                }))}
              />
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
