'use client';

import Button from '@/component/ui/button';

type PrintButtonProps = {
  label: string;
};

export default function PrintButton({ label }: PrintButtonProps) {
  return (
    <Button variant="secondary" onClick={() => window.print()}>
      {label}
    </Button>
  );
}
