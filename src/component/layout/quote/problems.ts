import { QuoteViolation, QuoteViolationKey } from '@/types/api/quote.type';

export type QuoteField = 'type' | 'message' | 'name' | 'email' | 'consent';

export type QuoteProblem = {
  field: QuoteField | null;
  message: string;
};

export const VIOLATION_MESSAGE_KEYS: Record<QuoteViolationKey, string> = {
  'quote.type.invalid': 'violation.typeInvalid',
  'quote.name.invalid': 'violation.nameInvalid',
  'quote.email.invalid': 'violation.emailInvalid',
  'quote.message.invalid': 'violation.messageInvalid',
  'quote.locale.invalid': 'violation.localeInvalid',
  'quote.consent.required': 'violation.consentRequired',
  'quote.consent_version.invalid': 'violation.consentVersionInvalid',
  'quote.form_token.required': 'violation.formTokenRequired',
  'quote.catalog_hash.invalid': 'violation.catalogHashInvalid',
  'quote.catalog_hash.required': 'violation.catalogHashRequired',
  'quote.catalog_hash.not_allowed': 'violation.catalogHashNotAllowed',
  'quote.selection.required': 'violation.selectionRequired',
  'quote.selection.not_allowed': 'violation.selectionNotAllowed',
  'quote.code.invalid': 'violation.codeInvalid',
  'quote.features.too_many': 'violation.featuresTooMany',
  'quote.features.duplicate': 'violation.featuresDuplicate',
  'quote.fields.unknown': 'violation.fieldsUnknown',
};

const FIELD_OF_PATH: Record<string, QuoteField> = {
  type: 'type',
  message: 'message',
  name: 'name',
  email: 'email',
  consent: 'consent',
};

export const violationMessageKey = (key: string): string =>
  (VIOLATION_MESSAGE_KEYS as Record<string, string>)[key] ?? 'validationFailed';

export function readViolations(data: unknown): QuoteViolation[] {
  const list = (data as { violations?: unknown } | null)?.violations;
  if (!Array.isArray(list)) return [];
  return list.flatMap((item) => {
    const entry = item as { path?: unknown; key?: unknown } | null;
    return typeof entry?.path === 'string' && typeof entry.key === 'string'
      ? [{ path: entry.path, key: entry.key }]
      : [];
  });
}

export const fieldOfPath = (path: string): QuoteField | null =>
  FIELD_OF_PATH[path] ?? null;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const LIMITS = { name: 120, email: 180, message: 5000 } as const;

type Translate = (key: string) => string;

export function validateMessage(value: string, t: Translate): QuoteProblem[] {
  const trimmed = value.trim();
  if (!trimmed) return [{ field: 'message', message: t('messageRequired') }];
  if (trimmed.length > LIMITS.message) {
    return [{ field: 'message', message: t('messageTooLong') }];
  }
  return [];
}

export function validateContact(
  values: { name: string; email: string; consent: boolean },
  t: Translate,
): QuoteProblem[] {
  const problems: QuoteProblem[] = [];
  const name = values.name.trim();
  const email = values.email.trim();
  if (!name) problems.push({ field: 'name', message: t('nameRequired') });
  else if (name.length > LIMITS.name) {
    problems.push({ field: 'name', message: t('nameTooLong') });
  }
  if (!EMAIL_PATTERN.test(email) || email.length > LIMITS.email) {
    problems.push({ field: 'email', message: t('emailInvalid') });
  }
  if (!values.consent) {
    problems.push({ field: 'consent', message: t('consentRequired') });
  }
  return problems;
}
