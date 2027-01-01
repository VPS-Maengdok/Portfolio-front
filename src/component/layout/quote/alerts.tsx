'use client';

import Button from '@/component/ui/button';
import { formatEuros } from '@/lib/catalog';
import { QuoteEstimate } from '@/types/api/quote.type';
import { useLocale, useTranslations } from 'next-intl';

export type QuoteAlertState =
  | {
      kind:
        | 'network'
        | 'unavailable'
        | 'networkSubmit'
        | 'unavailableSubmit'
        | 'generic'
        | 'tokenTooEarly'
        | 'tokenExpired'
        | 'tokenInvalid'
        | 'optionUnavailable'
        | 'validationFailed';
    }
  | { kind: 'rateLimited'; retryAfter: number | null }
  | { kind: 'priceChanged'; previous: QuoteEstimate; current: QuoteEstimate };

type QuoteAlertProps = {
  alert: QuoteAlertState;
  busy: boolean;
  cooldown: boolean;
  onRetry: () => void;
  onConfirmPrice: () => void;
};

const CENTS = 100;

export default function QuoteAlert({
  alert,
  busy,
  cooldown,
  onRetry,
  onConfirmPrice,
}: QuoteAlertProps) {
  const t = useTranslations('quote');
  const locale = useLocale();

  const range = (estimate: QuoteEstimate) =>
    t('range', {
      low: formatEuros(locale, estimate.low / CENTS),
      high: formatEuros(locale, estimate.high / CENTS),
    });

  let title: string | null = null;
  let text: string;
  let action: 'retry' | 'confirm' | null = null;

  switch (alert.kind) {
    case 'network':
      title = t('networkTitle');
      text = t('networkText');
      action = 'retry';
      break;
    case 'networkSubmit':
      title = t('networkTitle');
      text = t('networkSubmitText');
      action = 'retry';
      break;
    case 'unavailableSubmit':
      title = t('unavailableTitle');
      text = t('unavailableSubmitText');
      action = 'retry';
      break;
    case 'unavailable':
      title = t('unavailableTitle');
      text = t('unavailableText');
      action = 'retry';
      break;
    case 'rateLimited':
      title = t('rateLimitedTitle');
      text =
        alert.retryAfter === null
          ? t('rateLimitedText')
          : t('rateLimitedWait', { seconds: alert.retryAfter });
      action = 'retry';
      break;
    case 'priceChanged':
      title = t('priceChangedTitle');
      text = t('priceChangedText', {
        previous: range(alert.previous),
        current: range(alert.current),
      });
      action = 'confirm';
      break;
    case 'tokenTooEarly':
      text = t('tokenTooEarly');
      break;
    case 'tokenExpired':
      text = t('tokenExpired');
      break;
    case 'tokenInvalid':
      text = t('tokenInvalid');
      break;
    case 'optionUnavailable':
      text = t('optionUnavailable');
      break;
    case 'validationFailed':
      text = t('validationFailed');
      break;
    default:
      text = t('genericError');
  }

  return (
    <div
      role="alert"
      className="flex max-w-prose flex-col items-start gap-3 border border-border border-s-4 border-s-accent bg-surface-raised p-6"
    >
      {title ? (
        <h2 className="m-0 font-display text-[1.5rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]">
          {title}
        </h2>
      ) : null}
      <p className="m-0">{text}</p>
      {action === 'retry' ? (
        <Button variant="secondary" disabled={busy || cooldown} onClick={onRetry}>
          {t('retry')}
        </Button>
      ) : null}
      {action === 'confirm' ? (
        <Button disabled={busy} onClick={onConfirmPrice}>
          {t('confirmPrice')}
        </Button>
      ) : null}
    </div>
  );
}
