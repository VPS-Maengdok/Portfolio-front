import { Link } from '@/types/api/link.type';
import { ApiResult, serverGet } from '../serverApi';

export function searchLink(
  label: string,
  locale: string,
): Promise<ApiResult<Link>> {
  return serverGet<Link>('/link/search', {
    expect: 'object',
    query: { label, locale },
    tags: ['links'],
    expectNotFound: true,
  });
}
