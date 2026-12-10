import { Project } from '@/types/api/project.type';
import { ApiResult, serverGet } from '../serverApi';

export function getProjects(locale: string): Promise<ApiResult<Project[]>> {
  return serverGet<Project[]>('/project/', {
    query: { locale },
    tags: ['projects'],
  });
}

export function getProject(
  id: number,
  locale: string,
): Promise<ApiResult<Project>> {
  return serverGet<Project>(`/project/${id}`, {
    query: { locale },
    tags: ['projects', `project-${id}`],
  });
}
