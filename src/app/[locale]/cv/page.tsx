import Resume from '@/component/layout/resume';
import { getFirstCurriculum } from '@/service/api/curriculum.api';
import { setRequestLocale } from 'next-intl/server';

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const result = await getFirstCurriculum(locale);

  return <Resume curriculum={result.data} hasError={result.error !== null} />;
}
