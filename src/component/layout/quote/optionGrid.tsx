'use client';

import ExampleBadge from '@/component/ui/exampleBadge';
import { formatEuros, formatMultiplier } from '@/lib/catalog';
import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { QuoteChoice } from './catalog';

type OptionGridProps = {
  name: string;
  legend: ReactNode;
  hint?: ReactNode;
  choices: QuoteChoice[];
  selected: string[];
  multiple?: boolean;
  priceKind: 'base' | 'addition' | 'multiplier';
  error?: string;
  errorId?: string;
  onToggle: (code: string, checked: boolean) => void;
};

export default function OptionGrid({
  name,
  legend,
  hint,
  choices,
  selected,
  multiple = false,
  priceKind,
  error,
  errorId,
  onToggle,
}: OptionGridProps) {
  const locale = useLocale();
  const services = useTranslations('services');

  const priceOf = (choice: QuoteChoice): string | null => {
    if (priceKind === 'multiplier') {
      return choice.multiplier === null
        ? null
        : services('multiplier', {
            value: formatMultiplier(locale, choice.multiplier),
          });
    }
    if (choice.price === null) return null;
    const price = formatEuros(locale, choice.price);
    return priceKind === 'base'
      ? services('from', { price })
      : services('addPrice', { price });
  };

  return (
    <fieldset className="m-0 flex min-w-0 flex-col gap-4 border-0 p-0">
      <legend className="mb-4 font-display text-[1.5rem] leading-[1.1] text-fg [&:lang(ko)]:leading-[1.3]">
        {legend}
        {hint ? (
          <small className="ms-2 font-sans text-caption text-fg-muted">
            {hint}
          </small>
        ) : null}
      </legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {choices.map((choice) => {
          const price = priceOf(choice);
          const checked = selected.includes(choice.code);
          return (
            <label
              key={choice.code}
              className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-surface p-4 transition-colors duration-fast ease-standard hover:border-border-strong has-[:checked]:border-accent has-[:focus-visible]:border-highlight motion-reduce:transition-none"
            >
              <input
                type={multiple ? 'checkbox' : 'radio'}
                name={name}
                value={choice.code}
                checked={checked}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                onChange={(event) => onToggle(choice.code, event.target.checked)}
                className="mt-1 size-5 shrink-0 accent-accent"
              />
              <span className="flex min-w-0 flex-col gap-1">
                <span className="font-semibold text-fg">
                  {choice.label}
                  {choice.isExample ? (
                    <ExampleBadge label={services('example')} />
                  ) : null}
                </span>
                {choice.description ? (
                  <span className="text-caption text-fg-muted">
                    {choice.description}
                  </span>
                ) : null}
                {price ? (
                  <span className="text-caption font-medium text-highlight">
                    {price}
                  </span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-caption font-medium text-accent"
        >
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
