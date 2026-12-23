import { ProjectDetails, ProjectList } from '@/types/api/project.type';
import { ApiResult, serverGet } from '../serverApi';

export function getProjects(
  locale: string,
): Promise<ApiResult<ProjectList[]>> {
  return serverGet<ProjectList[]>('/project/', {
    expect: 'array',
    query: { locale },
    tags: ['projects'],
  });
}

export function getProject(
  id: number,
  locale: string,
): Promise<ApiResult<ProjectDetails>> {
  return serverGet<ProjectDetails>(`/project/${id}`, {
    expect: 'object',
    query: { locale },
    tags: ['projects', `project-${id}`],
  });
}

export function getProjectBySlug(
  slug: string,
  locale: string,
): Promise<ApiResult<ProjectDetails>> {
  return serverGet<ProjectDetails>(
    `/project/by-slug/${encodeURIComponent(slug)}`,
    {
      expect: 'object',
      query: { locale },
      tags: ['projects', `project-slug-${slug}`],
      expectNotFound: true,
    },
  );
}
