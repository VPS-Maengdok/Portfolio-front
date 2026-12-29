import type { ReactNode } from 'react';

type SectionHeadingProps = {
  id?: string;
  level?: 1 | 2 | 3;
  eyebrow?: ReactNode;
  lead?: ReactNode;
  className?: string;
  titleClassName?: string;
  children: ReactNode;
};

const sizes = {
  1: 'text-heading-1',
  2: 'text-heading-2',
  3: 'text-heading-3',
} as const;

export default function SectionHeading({
  id,
  level = 2,
  eyebrow,
  lead,
  className = '',
  titleClassName,
  children,
}: SectionHeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <header className={`flex flex-col gap-3 ${className}`}>
      {eyebrow ? (
        <p className="text-eyebrow font-medium uppercase tracking-label text-highlight">
          {eyebrow}
        </p>
      ) : null}
      <Tag id={id} className={`font-display ${titleClassName ?? sizes[level]}`}>
        {children}
      </Tag>
      {lead ? <p className="max-w-prose text-lead text-fg-muted">{lead}</p> : null}
    </header>
  );
}
