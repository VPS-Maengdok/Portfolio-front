export type ApiRequest = {
  result: string;
  code: number;
  msg: string;
  key?: string;
};

export type ApiEnvelope<T> = {
  request: ApiRequest;
  data: T;
};

export const API_ERROR_KEYS = [
  'error.internal',
  'error.bad_request',
  'error.unauthorized',
  'error.forbidden',
  'error.not_found',
  'error.method_not_allowed',
  'error.conflict',
  'error.validation_failed',
  'error.too_many_requests',
] as const;

export type ApiErrorKey = (typeof API_ERROR_KEYS)[number];
