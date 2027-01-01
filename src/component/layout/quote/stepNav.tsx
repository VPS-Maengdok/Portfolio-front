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
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
      {first ? (
        <Button href="/quote" variant="secondary" className="max-sm:flex-1">
          {t('back')}
        </Button>
      ) : (
        <Button
          variant="secondary"
          className="max-sm:flex-1"
          disabled={busy}
          onClick={onBack}
        >
          {t('back')}
        </Button>
      )}
      <Button
        className="max-sm:flex-1"
        onClick={onNext}
        disabled={disabled}
      >
        {label}
      </Button>
    </div>
  );
}
