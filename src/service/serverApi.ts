import { getBackendUrl } from '@/lib/env';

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

    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(timeoutMs),
      next: { revalidate, tags },
    });

    if (!response.ok) {
      const failure = (await response.json().catch(() => null)) as
        | ApiEnvelope
        | null;
      const detail = failure?.request?.msg;
      return {
        data: null,
        error: detail
          ? `HTTP ${response.status}: ${detail}`
          : `HTTP ${response.status}`,
      };
    }

    const envelope = (await response.json()) as ApiEnvelope;
    const code = envelope.request?.code;

    if (typeof code !== 'number' || code < 200 || code >= 300) {
      const message = envelope.request?.msg ?? 'unknown error';
      return { data: null, error: `API ${code ?? 'unknown'}: ${message}` };
    }

    if (!matchesShape(envelope.data, expect)) {
      return { data: null, error: `Unexpected data shape (expected ${expect})` };
    }

    return { data: envelope.data as T, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
