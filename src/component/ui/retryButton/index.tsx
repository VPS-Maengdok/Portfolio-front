'use client';

import Button from '@/component/ui/button';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useTransition } from 'react';

type RetryButtonProps = {
  label: string;
};

export default function RetryButton({ label }: RetryButtonProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasPending = useRef(false);

  useEffect(() => {
    if (pending) {
      wasPending.current = true;
      return;
    }
    if (wasPending.current) {
      wasPending.current = false;
      buttonRef.current?.focus();
    }
  }, [pending]);

  useEffect(() => {
    const button = buttonRef.current;
    return () => {
      if (wasPending.current || document.activeElement === button) {
        document.getElementById('main')?.focus();
      }
    };
  }, []);

  return (
    <Button
      ref={buttonRef}
      variant="secondary"
      aria-disabled={pending}
      aria-busy={pending}
      onClick={() => {
        if (pending) return;
        startTransition(() => {
          router.refresh();
        });
      }}
    >
      {label}
    </Button>
  );
}
