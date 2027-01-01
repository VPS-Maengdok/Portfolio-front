import { debugMessageOf } from '@/lib/apiLog.mjs';
import { ApiEnvelope } from '@/types/api/envelope.type';
import {
  ApiErrorMessageKey,
  ApiFailureKind,
  apiErrorMessageKey,
} from '@/lib/apiError';

export type ApiResult<T> =
  | { data: T; error: null }
  | {
      data: null;
      error: string;
      status: number | null;
      key: ApiErrorMessageKey;
    };

export type ExpectedShape = 'array' | 'object';

type FailureKind = ApiFailureKind;

export type ApiQuery = Record<string, string | number | boolean | undefined>;

export type ApiGetOptions = {
  expect: ExpectedShape;
  query?: ApiQuery;
  tags?: string[];
  revalidate?: number;
  timeoutMs?: number;
  expectNotFound?: boolean;
};

type WireEnvelope = Partial<ApiEnvelope<unknown>>;

type FailureDetails = {
  status?: number;
  key?: string;
  detail?: string;
  code?: string;
  contentType?: string;
};

const SYSTEM_CODE_PATTERN = /^[A-Z0-9_]{3,40}$/;
const MIME_TYPE_PATTERN = /^[a-z0-9][a-z0-9.+-]{0,63}\/[a-z0-9][a-z0-9.+-]{0,63}$/;

export class ApiFailure extends Error {
  readonly status?: number;
  readonly key?: string;
  readonly detail?: string;
  readonly code?: string;
  readonly contentType?: string;

  constructor(
    readonly kind: FailureKind,
    message: string,
    details: FailureDetails = {},
  ) {
    super(message);
    this.status = details.status;
    this.key = details.key;
    this.detail = details.detail;
    this.code = details.code;
    this.contentType = details.contentType;
  }
}

const keyOf = (envelope: WireEnvelope | null): string | undefined => {
  const key = envelope?.request?.key;
  return typeof key === 'string' ? key : undefined;
};

const detailOf = (envelope: WireEnvelope | null): string | undefined =>
  debugMessageOf(envelope, process.env.NODE_ENV === 'development');

const isTimeout = (error: unknown): boolean =>
  error instanceof Error && error.name === 'TimeoutError';

const systemCodeOf = (error: unknown): string | undefined => {
  const source = error as { cause?: { code?: unknown }; code?: unknown } | null;
  const candidate = source?.cause?.code ?? source?.code;
  return typeof candidate === 'string' && SYSTEM_CODE_PATTERN.test(candidate)
    ? candidate
    : undefined;
};

const contentTypeOf = (response: Response): string | undefined => {
  const mime = response.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase();
  return mime && MIME_TYPE_PATTERN.test(mime) ? mime : undefined;
};

const matchesShape = (value: unknown, expect: ExpectedShape): boolean =>
  expect === 'array'
    ? Array.isArray(value)
    : typeof value === 'object' && value !== null && !Array.isArray(value);

async function readEnvelope(response: Response): Promise<WireEnvelope> {
  try {
    return (await response.json()) as WireEnvelope;
  } catch (error) {
    if (isTimeout(error)) {
      throw new ApiFailure('timeout', 'Request timed out', {
        status: response.status,
      });
    }
    throw new ApiFailure('parse', 'Response is not valid JSON', {
      status: response.status,
      contentType: contentTypeOf(response),
    });
  }
}

export async function fetchEnvelopeData(
  href: string,
  expect: ExpectedShape,
  timeoutMs: number,
): Promise<unknown> {
  let response: Response;

  try {
    response = await fetch(href, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    if (isTimeout(error)) {
      throw new ApiFailure('timeout', 'Request timed out');
    }
    throw new ApiFailure('network', 'Network error', {
      code: systemCodeOf(error),
    });
  }

  if (!response.ok) {
    const failure = await readEnvelope(response).catch(() => null);
    throw new ApiFailure('http', `HTTP ${response.status}`, {
      status: response.status,
      key: keyOf(failure),
      detail: detailOf(failure),
    });
  }

  const envelope = await readEnvelope(response);
  const code = envelope.request?.code;

  if (typeof code !== 'number' || code < 200 || code >= 300) {
    throw new ApiFailure('envelope', `API ${code ?? 'unknown'}`, {
      status: response.status,
      key: keyOf(envelope),
      detail: detailOf(envelope),
    });
  }

  if (!matchesShape(envelope.data, expect)) {
    throw new ApiFailure(
      'shape',
      `Unexpected data shape (expected ${expect})`,
      { status: response.status },
    );
  }

  return envelope.data;
}

export const classify = (error: unknown): ApiFailure => {
  if (error instanceof ApiFailure) return error;
  if (isTimeout(error)) return new ApiFailure('timeout', 'Request timed out');
  return new ApiFailure('network', 'Network error', {
    code: systemCodeOf(error),
  });
};

const NOT_FOUND_KEY = 'error.not_found';

export const isExpectedNotFound = (failure: ApiFailure): boolean =>
  failure.kind === 'http' &&
  failure.status === 404 &&
  failure.key === NOT_FOUND_KEY;

export const logFailure = (
  failure: ApiFailure,
  path: string,
  locale: string | undefined,
  level: 'error' | 'warn',
) => {
  const inBrowser = typeof window !== 'undefined';
  const effectiveLevel =
    inBrowser && (failure.kind === 'network' || failure.kind === 'timeout')
      ? 'warn'
      : level;
  console[effectiveLevel](
    JSON.stringify({
      kind: failure.kind,
      path,
      locale,
      status: failure.status,
      key: failure.key,
      message: failure.detail,
      code: failure.code,
      contentType: failure.contentType,
    }),
  );
};

export const buildApiUrl = (
  base: string,
  path: string,
  query: ApiQuery | undefined,
): string => {
  const url = new URL(path, base);
  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  });
  return url.toString();
};

export const failureResult = <T>(
  error: unknown,
  path: string,
  query: ApiQuery | undefined,
  expectNotFound: boolean,
): ApiResult<T> => {
  const failure = classify(error);
  logFailure(
    failure,
    path,
    typeof query?.locale === 'string' ? query.locale : undefined,
    expectNotFound && isExpectedNotFound(failure) ? 'warn' : 'error',
  );
  return {
    data: null,
    error: failure.message,
    status: failure.status ?? null,
    key: apiErrorMessageKey(failure.kind, failure.key, failure.status),
  };
};

export type ApiPostOutcome =
  | { ok: true; status: number; data: unknown }
  | {
      ok: false;
      status: number | null;
      key: string | null;
      data: unknown;
      retryAfter: number | null;
      failure: FailureKind;
    };

const RETRY_AFTER_PATTERN = /^\d{1,6}$/;

const retryAfterOf = (response: Response): number | null => {
  const raw = response.headers.get('retry-after')?.trim() ?? '';
  return RETRY_AFTER_PATTERN.test(raw) ? Number(raw) : null;
};

export async function postEnvelope(
  href: string,
  body: unknown,
  timeoutMs: number,
): Promise<ApiPostOutcome> {
  let response: Response;

  try {
    response = await fetch(href, {
      method: 'POST',
      headers:
        body === undefined
          ? { Accept: 'application/json' }
          : { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    const failure = classify(error);
    return {
      ok: false,
      status: null,
      key: null,
      data: null,
      retryAfter: null,
      failure: failure.kind,
    };
  }

  const envelope = await readEnvelope(response).catch(() => null);
  const code = envelope?.request?.code;
  const succeeded =
    response.ok && typeof code === 'number' && code >= 200 && code < 300;

  if (succeeded) {
    return { ok: true, status: response.status, data: envelope?.data };
  }

  return {
    ok: false,
    status: response.status,
    key: keyOf(envelope) ?? null,
    data: envelope?.data ?? null,
    retryAfter: retryAfterOf(response),
    failure: envelope ? 'http' : 'parse',
  };
}
