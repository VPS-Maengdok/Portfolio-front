import { ProjectBase } from '@/types/api/project.type';

export type ProjectKind = 'work' | 'school' | 'side';

export const getProjectKind = (
  project: Pick<
    ProjectBase,
    'company' | 'school' | 'isCompanyVisible' | 'isSchoolVisible'
  >,
): ProjectKind => {
  if (project.company || project.isCompanyVisible === false) return 'work';
  if (project.school || project.isSchoolVisible === false) return 'school';
  return 'side';
};
