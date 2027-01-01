import {
  QuoteCreated,
  QuoteEstimate,
  QuoteFormToken,
  QuoteRequest,
  QuoteSelection,
} from '@/types/api/quote.type';
import { browserPost, BrowserPostResult } from '../browserApi';

export const QUOTE_SUBMIT_TIMEOUT_MS = 30000;

export function requestQuoteToken(): Promise<
  BrowserPostResult<QuoteFormToken>
> {
  return browserPost<QuoteFormToken>('/quotes/token');
}

export function requestQuoteEstimate(
  locale: string,
  selection: QuoteSelection,
): Promise<BrowserPostResult<QuoteEstimate>> {
  return browserPost<QuoteEstimate>('/quotes/estimate', {
    query: { locale },
    body: {
      type: selection.type,
      complexity: selection.complexity,
      delay: selection.delay,
      features: selection.features,
    },
  });
}

export function submitQuote(
  request: QuoteRequest,
): Promise<BrowserPostResult<QuoteCreated>> {
  return browserPost<QuoteCreated>('/quotes', {
    body: request,
    timeoutMs: QUOTE_SUBMIT_TIMEOUT_MS,
  });
}
