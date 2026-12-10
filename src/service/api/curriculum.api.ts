import { Curriculum } from '@/types/api/curriculum.type';
import { ApiResult, serverGet } from '../serverApi';

export function getFirstCurriculum(
  locale: string,
): Promise<ApiResult<Curriculum>> {
  return serverGet<Curriculum>('/curriculum/first', {
    expect: 'object',
    query: { locale },
    tags: ['curriculum'],
  });
}

export function getPdfUrl(id: number, locale: string): string {
  const base = process.env.NEXT_PUBLIC_BACK_END_URL ?? '';
  const path = `/curriculum/pdf/${id}?locale=${encodeURIComponent(
    locale,
  )}&disposition=inline`;
  return `${base.replace(/\/$/, '')}${path}`;
}
