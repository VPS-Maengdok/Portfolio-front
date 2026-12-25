import { normalizeTranslations } from '@/app/utils/normalizer/translation.normalizer';
import { Curriculum } from '@/types/api/curriculum.type';
import { WorkType } from '@/types/api/workType.type';

const toList = (value: WorkType[] | WorkType | null | undefined): WorkType[] =>
  Array.isArray(value) ? value : value ? [value] : [];

export const composeContractBadge = (
  curriculum: Curriculum,
  openToFreelance: string,
): string | null => {
  const contract = curriculum.contractTypeLabel?.trim();
  if (!contract) return null;

  const workModes = toList(curriculum.workType).flatMap((workType) =>
    normalizeTranslations(workType.i18n).flatMap((i18n) =>
      i18n.label ? [i18n.label] : [],
    ),
  );

  return [
    contract,
    ...workModes,
    ...(curriculum.isOpenToFreelance === true ? [openToFreelance] : []),
  ].join(' · ');
};
