import type { ReactNode } from 'react';

type TimelineProps = {
  children: ReactNode;
};

export function Timeline({ children }: TimelineProps) {
  return (
    <ol className="flex flex-col border-l border-highlight pl-6">{children}</ol>
  );
}

type TimelineItemProps = {
  period: string;
  title: string;
  organisation?: ReactNode;
  description?: string | null;
  children?: ReactNode;
};

export function TimelineItem({
  period,
  title,
  organisation,
  description,
  children,
}: TimelineItemProps) {
  return (
    <li className="relative flex flex-col gap-2 pb-8 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute -left-7 top-2 size-2 rotate-45 border border-highlight bg-canvas"
      />
      {period ? (
        <p className="text-eyebrow uppercase tracking-label text-fg-muted">
          {period}
        </p>
      ) : null}
      <h3 className="font-display text-heading-3">{title}</h3>
      {organisation ? <p className="text-highlight">{organisation}</p> : null}
      {description ? (
        <p className="max-w-prose whitespace-pre-line text-fg-muted">
          {description}
        </p>
      ) : null}
      {children}
    </li>
  );
}
