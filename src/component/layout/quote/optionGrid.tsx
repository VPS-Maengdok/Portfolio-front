'use client';

import ExampleBadge from '@/component/ui/exampleBadge';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { QuoteChoice } from './catalog';

type OptionGridProps = {
  name: string;
  legend: ReactNode;
  hint?: ReactNode;
  choices: QuoteChoice[];
  selected: string[];
  multiple?: boolean;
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
  error,
  errorId,
  onToggle,
}: OptionGridProps) {
  const services = useTranslations('services');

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
      <div className="grid grid-cols-[repeat(auto-fit,minmax(12.5rem,1fr))] gap-3">
        {choices.map((choice) => (
          <label
            key={choice.code}
            className="group relative block cursor-pointer"
          >
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={name}
              value={choice.code}
              checked={selected.includes(choice.code)}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              onChange={(event) => onToggle(choice.code, event.target.checked)}
              className="peer absolute inset-0 m-0 size-full appearance-none opacity-0"
            />
            <span className="flex h-full flex-col gap-1 border border-border-strong p-4 transition-colors duration-fast ease-standard group-hover:border-fg peer-checked:border-highlight peer-checked:bg-surface peer-checked:shadow-[inset_var(--stroke-bold)_0_0_0_var(--highlight)] peer-checked:group-hover:border-highlight peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-highlight motion-reduce:transition-none">
              <span className="font-medium text-fg">
                {choice.label}
                {choice.isExample ? (
                  <ExampleBadge label={services('example')} />
                ) : null}
              </span>
              {choice.description ? (
                <span className="text-caption leading-snug text-fg-muted">
                  {choice.description}
                </span>
              ) : null}
            </span>
          </label>
        ))}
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
