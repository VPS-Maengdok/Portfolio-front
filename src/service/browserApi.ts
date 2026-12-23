import { getPublicBackendUrl } from '@/lib/env';
import {
  ApiGetOptions,
  ApiResult,
  buildApiUrl,
  failureResult,
  fetchEnvelopeData,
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
