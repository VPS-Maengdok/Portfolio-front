import { getBackendUrl } from '@/lib/env';
import { unstable_cache } from 'next/cache';
import {
  ApiGetOptions,
  ApiResult,
  buildApiUrl,
  failureResult,
  fetchEnvelopeData,
} from './apiClient';

export type { ApiResult } from './apiClient';

export async function serverGet<T>(
  path: string,
  {
    expect,
    query,
    tags,
    revalidate = 300,
    timeoutMs = 8000,
    expectNotFound = false,
  }: ApiGetOptions,
): Promise<ApiResult<T>> {
  try {
    const href = buildApiUrl(getBackendUrl(), path, query);
    const cachedFetch = unstable_cache(fetchEnvelopeData, ['server-get', href], {
      revalidate,
      tags,
    });

    const data = (await cachedFetch(href, expect, timeoutMs)) as T;
    return { data, error: null };
  } catch (error) {
    return failureResult<T>(error, path, query, expectNotFound);
  }
}
