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
      className="flex flex-col gap-4"
    >
      <h2 id={titleId} className="font-display text-heading-2">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function LegalParagraph({ children }: { children: ReactNode }) {
  return <p className="m-0 max-w-prose text-body text-fg">{children}</p>;
}

export function LegalFacts({ children }: { children: ReactNode }) {
  return (
    <dl className="m-0 grid max-w-prose grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-[max-content_1fr]">
      {children}
    </dl>
  );
}

export function LegalFact({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <dt className="text-body font-semibold text-fg-muted">{label}</dt>
      <dd className="m-0 text-body text-fg">{children}</dd>
    </>
  );
}
