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
