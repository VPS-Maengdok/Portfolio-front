import type { ElementType, ReactNode } from 'react';

type PanelProps = {
  as?: ElementType;
  tone?: 'surface' | 'raised';
  interactive?: boolean;
  className?: string;
  children: ReactNode;
};

export default function Panel({
  as: Tag = 'div',
  tone = 'surface',
  interactive = false,
  className = '',
  children,
}: PanelProps) {
  const background = tone === 'raised' ? 'bg-surface-raised' : 'bg-surface';
  const hover = interactive
    ? 'transition-colors duration-fast ease-standard hover:border-border-strong has-[:focus-visible]:border-border-strong'
    : '';

  return (
    <Tag
      className={`relative flex flex-col gap-4 rounded-md border border-border p-5 md:p-8 ${background} ${hover} ${className}`}
    >
      {children}
    </Tag>
  );
}
