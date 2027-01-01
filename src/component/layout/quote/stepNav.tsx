'use client';

import Button from '@/component/ui/button';
import { useTranslations } from 'next-intl';

type StepNavProps = {
  first: boolean;
  busy: boolean;
  label: string;
  disabled: boolean;
  onBack: () => void;
  onNext: () => void;
};

export default function StepNav({
  first,
  busy,
  label,
  disabled,
  onBack,
  onNext,
}: StepNavProps) {
  const t = useTranslations('quote');

  return (
    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
      {first ? (
        <Button href="/quote" variant="ghost">
          {t('back')}
        </Button>
      ) : (
        <Button variant="ghost" disabled={busy} onClick={onBack}>
          {t('back')}
        </Button>
      )}
      <Button onClick={onNext} disabled={disabled}>
        {label}
      </Button>
    </div>
  );
}
