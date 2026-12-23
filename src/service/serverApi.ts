import { debugMessageOf } from '@/lib/apiLog.mjs';
import { getBackendUrl } from '@/lib/env';
import { unstable_cache } from 'next/cache';

export type ApiResult<T> =
  | { data: T; error: null }
  | { data: null; error: string };

type ExpectedShape = 'array' | 'object';

type FailureKind =
  | 'http'
  | 'envelope'
  | 'shape'
  | 'parse'
  | 'timeout'
  | 'network';

type ServerGetOptions = {
  expect: ExpectedShape;
  query?: Record<string, string | number | boolean | undefined>;
  tags?: string[];
  revalidate?: number;
  timeoutMs?: number;
  expectNotFound?: boolean;
};

type ApiEnvelope = {
  request?: { result?: string; code?: number; msg?: string; key?: string };
  data?: unknown;
};

type FailureDetails = {
  status?: number;
  key?: string;
  detail?: string;
  code?: string;
  contentType?: string;
};

const SYSTEM_CODE_PATTERN = /^[A-Z0-9_]{3,40}$/;
const MIME_TYPE_PATTERN = /^[a-z0-9][a-z0-9.+-]{0,63}\/[a-z0-9][a-z0-9.+-]{0,63}$/;

class ApiFailure extends Error {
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

const keyOf = (envelope: ApiEnvelope | null): string | undefined => {
  const key = envelope?.request?.key;
  return typeof key === 'string' ? key : undefined;
};

const detailOf = (envelope: ApiEnvelope | null): string | undefined =>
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

async function readEnvelope(response: Response): Promise<ApiEnvelope> {
  try {
    return (await response.json()) as ApiEnvelope;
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

async function fetchEnvelopeData(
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

const classify = (error: unknown): ApiFailure => {
  if (error instanceof ApiFailure) return error;
  if (isTimeout(error)) return new ApiFailure('timeout', 'Request timed out');
  return new ApiFailure('network', 'Network error', {
    code: systemCodeOf(error),
  });
};

const NOT_FOUND_KEY = 'error.not_found';

const isExpectedNotFound = (failure: ApiFailure): boolean =>
  failure.kind === 'http' &&
  failure.status === 404 &&
  failure.key === NOT_FOUND_KEY;

const logFailure = (
  failure: ApiFailure,
  path: string,
  locale: string | undefined,
  level: 'error' | 'warn',
) => {
  console[level](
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

export async function serverGet<T>(
  path: string,
  {
    expect,
    query,
    tags,
    revalidate = 300,
    timeoutMs = 8000,
    expectNotFound = false,
  }: ServerGetOptions,
): Promise<ApiResult<T>> {
  const locale =
    typeof query?.locale === 'string' ? query.locale : undefined;

  try {
    const url = new URL(path, getBackendUrl());
    Object.entries(query ?? {}).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });

    const href = url.toString();
    const cachedFetch = unstable_cache(fetchEnvelopeData, ['server-get', href], {
      revalidate,
      tags,
    });

    const data = (await cachedFetch(href, expect, timeoutMs)) as T;
    return { data, error: null };
  } catch (error) {
    const failure = classify(error);
    logFailure(
      failure,
      path,
      locale,
      expectNotFound && isExpectedNotFound(failure) ? 'warn' : 'error',
    );
    return { data: null, error: failure.message };
  }
}
