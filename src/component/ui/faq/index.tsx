import type { ReactNode } from 'react';

type FaqItem = {
  id: string;
  question: ReactNode;
  answer: ReactNode;
};

export default function Faq({
  items,
  className = '',
  openFirst = false,
}: {
  items: FaqItem[];
  className?: string;
  openFirst?: boolean;
}) {
  return (
    <div className={`border-b border-border ${className}`}>
      {items.map(({ id, question, answer }, index) => (
        <details
          key={id}
          open={openFirst && index === 0 ? true : undefined}
          className="group border-t border-border py-4"
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-sm font-display text-question font-medium after:text-highlight after:content-['+'] group-open:after:content-['–'] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
            {question}
          </summary>
          <p className="mt-answer-top mb-0 text-fg-muted">{answer}</p>
        </details>
      ))}
    </div>
  );
}
