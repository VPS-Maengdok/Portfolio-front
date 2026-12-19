import type { ReactNode } from 'react';

type Tone = 'neutral' | 'accent' | 'support' | 'highlight';

type BadgeProps = {
  tone?: Tone;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

const tones: Record<Tone, string> = {
  neutral: 'border-border text-fg-muted',
  accent: 'border-accent text-accent',
  support: 'border-support text-support',
  highlight: 'border-highlight text-highlight',
};

export default function Badge({
  tone = 'neutral',
  icon,
  className = '',
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 rounded-pill border px-badge-x py-badge-y text-center text-caption font-medium leading-normal print:border-border print:bg-transparent print:text-fg ${tones[tone]} ${className}`}
    >
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center print:hidden">
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}
