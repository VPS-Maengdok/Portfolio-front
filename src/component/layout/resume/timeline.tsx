import type { ReactNode } from 'react';

type TimelineProps = {
  children: ReactNode;
};

export function Timeline({ children }: TimelineProps) {
  return <ol className="border-l border-highlight pl-[1.4rem]">{children}</ol>;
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
    <li className="relative pb-8 print:break-inside-avoid print:pb-[8pt]">
      <span
        aria-hidden="true"
        className="absolute left-[calc(-1.4rem-4px)] top-2 size-[7px] rotate-45 border border-highlight bg-canvas"
      />
      {period ? (
        <time className="block text-[0.8rem] tracking-[0.06em] text-fg-muted">
          {period}
        </time>
      ) : null}
      <h3 className="block font-display text-[1.35rem] font-medium leading-normal">
        {title}
      </h3>
      {organisation ? (
        <span className="text-[0.9rem] text-highlight">{organisation}</span>
      ) : null}
      {description ? (
        <p className="my-[0.4rem] whitespace-pre-line text-fg-muted">
          {description}
        </p>
      ) : null}
      {children}
    </li>
  );
}
