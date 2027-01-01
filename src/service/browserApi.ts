import { getPublicBackendUrl } from '@/lib/env';
import { ApiFailureKind } from '@/lib/apiError';
import {
  ApiFailure,
  ApiGetOptions,
  ApiQuery,
  ApiResult,
  buildApiUrl,
  failureResult,
  fetchEnvelopeData,
  logFailure,
  postEnvelope,
} from './apiClient';

export async function browserGet<T>(
  path: string,
  {
    expect,
    query,
    timeoutMs = 8000,
    expectNotFound = false,
  }: Pick<ApiGetOptions, 'expect' | 'query' | 'timeoutMs' | 'expectNotFound'>,
): Promise<ApiResult<T>> {
  try {
    const href = buildApiUrl(getPublicBackendUrl(), path, query);
    const data = (await fetchEnvelopeData(href, expect, timeoutMs)) as T;
    return { data, error: null };
  } catch (error) {
    return failureResult<T>(error, path, query, expectNotFound);
  }
}

export type BrowserPostResult<T> =
  | { ok: true; status: number; data: T }
  | {
      ok: false;
      status: number | null;
      key: string | null;
      data: unknown;
      retryAfter: number | null;
      failure: ApiFailureKind;
    };

export async function browserPost<T>(
  path: string,
  {
    body,
    query,
    timeoutMs = 10000,
  }: { body?: unknown; query?: ApiQuery; timeoutMs?: number } = {},
): Promise<BrowserPostResult<T>> {
  let href: string;
  try {
    href = buildApiUrl(getPublicBackendUrl(), path, query);
  } catch {
    return {
      ok: false,
      status: null,
      key: null,
      data: null,
      retryAfter: null,
      failure: 'network',
    };
  }
  const outcome = await postEnvelope(href, body, timeoutMs);

  if (outcome.ok) {
    return { ok: true, status: outcome.status, data: outcome.data as T };
  }

  logFailure(
    new ApiFailure(outcome.failure, `HTTP ${outcome.status ?? 'none'}`, {
      status: outcome.status ?? undefined,
      key: outcome.key ?? undefined,
    }),
    path,
    typeof query?.locale === 'string' ? query.locale : undefined,
    'error',
  );

  return outcome;
}
