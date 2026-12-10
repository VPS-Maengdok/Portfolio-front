import { Project } from '@/types/api/project.type';
import { ApiResult, serverGet } from '../serverApi';

export function getProjects(locale: string): Promise<ApiResult<Project[]>> {
  return serverGet<Project[]>('/project/', {
    expect: 'array',
    query: { locale },
    tags: ['projects'],
  });
}

export function getProject(
  id: number,
  locale: string,
): Promise<ApiResult<Project>> {
  return serverGet<Project>(`/project/${id}`, {
    expect: 'object',
    query: { locale },
    tags: ['projects', `project-${id}`],
  });
}
