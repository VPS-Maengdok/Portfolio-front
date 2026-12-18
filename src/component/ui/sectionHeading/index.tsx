import type { ReactNode } from 'react';

type SectionHeadingProps = {
  id?: string;
  level?: 1 | 2 | 3;
  eyebrow?: ReactNode;
  lead?: ReactNode;
  className?: string;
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
  children,
}: SectionHeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <header className={`flex flex-col gap-3 ${className}`}>
      {eyebrow ? (
        <p className="text-[0.78rem] font-medium uppercase tracking-label text-highlight">
          {eyebrow}
        </p>
      ) : null}
      <Tag id={id} className={`font-display ${sizes[level]}`}>
        {children}
      </Tag>
      <span aria-hidden="true" className="pattern pattern-band w-24" />
      {lead ? <p className="max-w-prose text-lead text-fg-muted">{lead}</p> : null}
    </header>
  );
}
