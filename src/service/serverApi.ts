import { getBackendUrl } from '@/lib/env';
import { unstable_cache } from 'next/cache';

export type ApiResult<T> =
  | { data: T; error: null }
  | { data: null; error: string };

type ExpectedShape = 'array' | 'object';

type ServerGetOptions = {
  expect: ExpectedShape;
  query?: Record<string, string | number | boolean | undefined>;
  tags?: string[];
  revalidate?: number;
  timeoutMs?: number;
};

type ApiEnvelope = {
  request?: { result?: string; code?: number; msg?: string };
  data?: unknown;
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
    const detail = failure?.request?.msg;
    throw new Error(
      detail ? `HTTP ${response.status}: ${detail}` : `HTTP ${response.status}`,
    );
  }

  const envelope = (await response.json()) as ApiEnvelope;
  const code = envelope.request?.code;

  if (typeof code !== 'number' || code < 200 || code >= 300) {
    const message = envelope.request?.msg ?? 'unknown error';
    throw new Error(`API ${code ?? 'unknown'}: ${message}`);
  }

  if (!matchesShape(envelope.data, expect)) {
    throw new Error(`Unexpected data shape (expected ${expect})`);
  }

  return envelope.data;
}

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
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
