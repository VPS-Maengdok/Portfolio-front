'use client';

import Button from '@/component/ui/button';
import ExampleBadge from '@/component/ui/exampleBadge';
import { formatEuros, formatMultiplier } from '@/lib/catalog';
import { QuoteEstimate, QuoteEstimateLine } from '@/types/api/quote.type';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';

type EstimateResultProps = {
  estimate: QuoteEstimate;
  isExample: boolean;
  disabled: boolean;
  onRefresh: () => void;
};

const CENTS = 100;

export default function EstimateResult({
  estimate,
  isExample,
  disabled,
  onRefresh,
}: EstimateResultProps) {
  const t = useTranslations('quote');
  const services = useTranslations('services');
  const locale = useLocale();
  const [copyStatus, setCopyStatus] = useState<'copied' | 'failed' | null>(null);

  const euros = (cents: number) => formatEuros(locale, cents / CENTS);
  const labelOf = (line: QuoteEstimateLine) => line.label ?? line.code;
  const range = t('range', {
    low: euros(estimate.low),
    high: euros(estimate.high),
  });

  const typeLine = estimate.lines.find((line) => line.kind === 'type');
  const featureLines = estimate.lines.filter((line) => line.kind === 'feature');
  const modifierLines = estimate.lines.filter(
    (line) => line.kind === 'complexity' || line.kind === 'delay',
  );

  const summary = () =>
    [
      t('summaryTitle', { type: typeLine ? labelOf(typeLine) : '' }),
      t('indicative'),
      t('summaryOptions', {
        options:
          featureLines.map(labelOf).join(', ') || t('summaryNone'),
      }),
      t('summaryRange', {
        range,
        min: estimate.weeksMin,
        max: estimate.weeksMax,
      }),
    ].join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary());
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="m-0 font-display text-[1.17em] leading-[1.1] [&:lang(ko)]:leading-[1.3]">
        {t('resultTitle')}
      </h2>
      <p className="m-0 max-w-[58ch] border-s-2 border-highlight ps-3 text-fg">
        {t('indicative')}
      </p>
      <p className="m-0 font-display text-[length:clamp(2.2rem,6vw,3.6rem)] leading-[1.1] font-medium text-highlight [&:lang(ko)]:leading-[1.3]">
        {range}
        {isExample ? <ExampleBadge label={services('example')} /> : null}
      </p>
      <p className="m-0 text-fg">
        {t('weeks', { min: estimate.weeksMin, max: estimate.weeksMax })}
      </p>
      <ul role="list" className="my-2 list-none p-0">
        {typeLine ? (
          <li className="flex justify-between gap-4 border-b border-border py-2 text-fg">
            <span>{labelOf(typeLine)}</span>
            <b className="font-semibold whitespace-nowrap text-fg">
              {euros(typeLine.price ?? 0)}
            </b>
          </li>
        ) : null}
        {featureLines.map((line) => (
          <li
            key={line.code}
            className="flex justify-between gap-4 border-b border-border py-2 text-fg"
          >
            <span>{labelOf(line)}</span>
            <b className="font-semibold whitespace-nowrap text-fg">
              {t('addPrice', { price: euros(line.price ?? 0) })}
            </b>
          </li>
        ))}
        {modifierLines.map((line) => (
          <li
            key={`${line.kind}-${line.code}`}
            className="flex justify-between gap-4 border-b border-border py-2 text-fg"
          >
            <span>
              {t(line.kind === 'delay' ? 'delayLine' : 'complexityLine', {
                label: labelOf(line).toLocaleLowerCase(locale),
              })}
            </span>
            <b className="font-semibold whitespace-nowrap text-fg">
              {t('multiplier', {
                value: formatMultiplier(
                  locale,
                  (line.multiplierHundredths ?? CENTS) / CENTS,
                ),
              })}
            </b>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={copy}>
          {t('copy')}
        </Button>
        <Button variant="ghost" disabled={disabled} onClick={onRefresh}>
          {t('refresh')}
        </Button>
        <p role="status" className="m-0 text-caption text-fg">
          {copyStatus === 'copied' ? t('copied') : null}
          {copyStatus === 'failed' ? t('copyFailed') : null}
        </p>
      </div>
    </div>
  );
}
