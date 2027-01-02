import type { ReactNode } from 'react';

type LegalSectionProps = {
  name: string;
  anchor?: string;
  title: ReactNode;
  children: ReactNode;
};

export default function LegalSection({
  name,
  anchor,
  title,
  children,
}: LegalSectionProps) {
  const titleId = `${name}-title`;

  return (
    <section
      id={anchor}
      aria-labelledby={titleId}
      className="mt-8 flex flex-col gap-4 border-t border-border py-8 first-of-type:mt-10"
    >
      <h2
        id={titleId}
        className="font-display text-[1.9rem] font-medium leading-[1.1] [&:lang(ko)]:leading-[1.3]"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export function LegalParagraph({ children }: { children: ReactNode }) {
  return <p className="m-0 max-w-[58ch] text-body text-fg-muted">{children}</p>;
}

export function LegalList({
  labelledBy,
  children,
}: {
  labelledBy?: string;
  children: ReactNode;
}) {
  return (
    <ul
      aria-labelledby={labelledBy}
      className="m-0 max-w-[58ch] list-disc ps-[1.1rem] text-body text-fg-muted marker:text-highlight [&>li+li]:mt-2">
      {children}
    </ul>
  );
}

export function LegalFacts({ children }: { children: ReactNode }) {
  return <dl className="m-0 grid gap-2">{children}</dl>;
}

export function LegalFact({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1 min-[600px]:grid-cols-[12rem_1fr] min-[600px]:gap-4">
      <dt className="pt-1 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-support [&:lang(ko)]:font-semibold [&:lang(ko)]:tracking-[0.08em]">
        {label}
      </dt>
      <dd className="m-0 text-body text-fg">{children}</dd>
    </div>
  );
}
