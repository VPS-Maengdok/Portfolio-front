import { Link } from '@/types/api/link.type';
import { ApiResult, serverGet } from '../serverApi';

export function searchLink(
  label: string,
  locale: string,
): Promise<ApiResult<Link>> {
  return serverGet<Link>('/link/search', {
    query: { label, locale },
    tags: ['links'],
  });
}
