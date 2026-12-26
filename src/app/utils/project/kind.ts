import { ProjectBase } from '@/types/api/project.type';

export type ProjectKind = 'work' | 'school' | 'side';

export const getProjectKind = (
  project: Pick<
    ProjectBase,
    'company' | 'school' | 'isCompanyVisible' | 'isSchoolVisible'
  >,
): ProjectKind => {
  const company =
    project.isCompanyVisible === false ? null : project.company;
  const school = project.isSchoolVisible === false ? null : project.school;

  if (company || project.isCompanyVisible === false) return 'work';
  if (school || project.isSchoolVisible === false) return 'school';
  return 'side';
};
