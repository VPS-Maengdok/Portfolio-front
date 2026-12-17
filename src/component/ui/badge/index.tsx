import type { ReactNode } from 'react';

type Tone = 'neutral' | 'accent' | 'support' | 'highlight';

type BadgeProps = {
  tone?: Tone;
  className?: string;
  children: ReactNode;
};

const tones: Record<Tone, string> = {
  neutral: 'text-fg-muted',
  accent: 'text-accent',
  support: 'text-support',
  highlight: 'text-highlight',
};

export default function Badge({
  tone = 'neutral',
  className = '',
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-pill border border-border-strong bg-surface px-3 py-0.5 text-caption font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
