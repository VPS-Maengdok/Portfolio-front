import { ServiceOptionKind } from './serviceOption.type';

export const QUOTE_CONSENT_VERSION = '2026-12';

export const QUOTE_VIOLATION_KEYS = [
  'quote.type.invalid',
  'quote.name.invalid',
  'quote.email.invalid',
  'quote.message.invalid',
  'quote.locale.invalid',
  'quote.consent.required',
  'quote.consent_version.invalid',
  'quote.form_token.required',
  'quote.catalog_hash.invalid',
  'quote.catalog_hash.required',
  'quote.catalog_hash.not_allowed',
  'quote.selection.required',
  'quote.selection.not_allowed',
  'quote.code.invalid',
  'quote.features.too_many',
  'quote.features.duplicate',
  'quote.fields.unknown',
] as const;

export type QuoteViolationKey = (typeof QUOTE_VIOLATION_KEYS)[number];

export type QuoteViolation = {
  path: string;
  key: string;
};

export type QuoteFormToken = {
  token: string;
  expiresAt: string;
};

export type QuoteSelection = {
  type: string;
  complexity: string;
  delay: string;
  features: string[];
};

export type QuoteEstimateLine = {
  kind: ServiceOptionKind;
  code: string;
  label: string | null;
  price: number | null;
  multiplierHundredths: number | null;
};

export type QuoteEstimate = {
  currency: string;
  low: number;
  high: number;
  weeksMin: number;
  weeksMax: number;
  lines: QuoteEstimateLine[];
  catalogHash: string;
};

export type QuoteContact = {
  name: string;
  email: string;
  message: string;
  locale: string;
  consent: boolean;
  consentVersion: string;
  formToken: string;
  website: string;
};

export type QuoteDetailedRequest = QuoteContact & {
  type: 'detailed';
  selection: QuoteSelection;
  catalogHash: string;
};

export type QuoteQuestionRequest = QuoteContact & {
  type: 'question';
};

export type QuoteRequest = QuoteDetailedRequest | QuoteQuestionRequest;

export type QuoteCreated = {
  reference: string;
  createdAt: string;
};
