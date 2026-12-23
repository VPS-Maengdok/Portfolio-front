import { API_ERROR_KEYS, ApiErrorKey } from '@/types/api/envelope.type';

export type ApiErrorMessageKey =
  | 'internal'
  | 'badRequest'
  | 'unauthorized'
  | 'forbidden'
  | 'notFound'
  | 'methodNotAllowed'
  | 'conflict'
  | 'validationFailed'
  | 'tooManyRequests'
  | 'network'
  | 'timeout'
  | 'invalidResponse'
  | 'unknown';

export const API_ERROR_MESSAGE_KEYS: Record<ApiErrorKey, ApiErrorMessageKey> = {
  'error.internal': 'internal',
  'error.bad_request': 'badRequest',
  'error.unauthorized': 'unauthorized',
  'error.forbidden': 'forbidden',
  'error.not_found': 'notFound',
  'error.method_not_allowed': 'methodNotAllowed',
  'error.conflict': 'conflict',
  'error.validation_failed': 'validationFailed',
  'error.too_many_requests': 'tooManyRequests',
};

export const isApiErrorKey = (key: unknown): key is ApiErrorKey =>
  typeof key === 'string' && (API_ERROR_KEYS as readonly string[]).includes(key);

export type ApiFailureKind =
  | 'http'
  | 'envelope'
  | 'shape'
  | 'parse'
  | 'timeout'
  | 'network';

export function apiErrorMessageKey(
  kind: ApiFailureKind,
  key: string | undefined,
): ApiErrorMessageKey {
  if (isApiErrorKey(key)) return API_ERROR_MESSAGE_KEYS[key];
  if (kind === 'timeout') return 'timeout';
  if (kind === 'network') return 'network';
  if (kind === 'parse' || kind === 'shape') return 'invalidResponse';
  return 'unknown';
}

export const apiErrorMessagePath = (key: ApiErrorMessageKey): string =>
  `apiErrors.${key}`;
