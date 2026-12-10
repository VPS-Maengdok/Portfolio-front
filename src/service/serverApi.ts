import { getBackendUrl } from '@/lib/env';
import { unstable_cache } from 'next/cache';

export type ApiResult<T> =
  | { data: T; error: null }
  | { data: null; error: string };

type ExpectedShape = 'array' | 'object';

type FailureKind = 'http' | 'envelope' | 'shape' | 'timeout' | 'network';

type ServerGetOptions = {
  expect: ExpectedShape;
  query?: Record<string, string | number | boolean | undefined>;
  tags?: string[];
  revalidate?: number;
  timeoutMs?: number;
};

type ApiEnvelope = {
  request?: { result?: string; code?: number; msg?: string; key?: string };
  data?: unknown;
};

class ApiFailure extends Error {
  constructor(
    readonly kind: FailureKind,
    message: string,
    readonly status?: number,
    readonly key?: string,
  ) {
    super(message);
  }
}

const keyOf = (envelope: ApiEnvelope | null): string | undefined => {
  const key = envelope?.request?.key;
  return typeof key === 'string' ? key : undefined;
};

const matchesShape = (value: unknown, expect: ExpectedShape): boolean =>
  expect === 'array'
    ? Array.isArray(value)
    : typeof value === 'object' && value !== null && !Array.isArray(value);

async function fetchEnvelopeData(
  href: string,
  expect: ExpectedShape,
  timeoutMs: number,
): Promise<unknown> {
  const response = await fetch(href, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    const failure = (await response.json().catch(() => null)) as ApiEnvelope | null;
    throw new ApiFailure(
      'http',
      `HTTP ${response.status}`,
      response.status,
      keyOf(failure),
    );
  }

  const envelope = (await response.json()) as ApiEnvelope;
  const code = envelope.request?.code;

  if (typeof code !== 'number' || code < 200 || code >= 300) {
    throw new ApiFailure(
      'envelope',
      `API ${code ?? 'unknown'}`,
      response.status,
      keyOf(envelope),
    );
  }

  if (!matchesShape(envelope.data, expect)) {
    throw new ApiFailure(
      'shape',
      `Unexpected data shape (expected ${expect})`,
      response.status,
    );
  }

  return envelope.data;
}

const classify = (error: unknown): ApiFailure => {
  if (error instanceof ApiFailure) return error;
  if (error instanceof Error && error.name === 'TimeoutError') {
    return new ApiFailure('timeout', 'Request timed out');
  }
  return new ApiFailure('network', 'Network error');
};

const logFailure = (failure: ApiFailure, path: string, locale?: string) => {
  console.error(
    JSON.stringify({
      kind: failure.kind,
      path,
      locale,
      status: failure.status,
      key: failure.key,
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
    logFailure(failure, path, locale);
    return { data: null, error: failure.message };
  }
}
