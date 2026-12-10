import { getBackendUrl } from '@/lib/env';

export type ApiResult<T> =
  | { data: T; error: null }
  | { data: null; error: string };

type ServerGetOptions = {
  query?: Record<string, string | number | boolean | undefined>;
  tags?: string[];
  /** Seconds the response stays in the Next.js data cache. */
  revalidate?: number;
};

/**
 * GET on the back-end from a Server Component. Never throws: the caller
 * renders an error state when `error` is set.
 */
export async function serverGet<T>(
  path: string,
  { query, tags, revalidate = 300 }: ServerGetOptions = {},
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
      next: { revalidate, tags },
    });

    if (!response.ok) {
      return { data: null, error: `HTTP ${response.status}` };
    }

    const json = (await response.json()) as { data: T };
    return { data: json.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
