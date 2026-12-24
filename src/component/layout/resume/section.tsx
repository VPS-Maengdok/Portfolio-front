import Rule from '@/component/ui/rule';
import type { ReactNode } from 'react';

type ResumeSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export default function ResumeSection({
  id,
  title,
  children,
}: ResumeSectionProps) {
  return (
    <>
      <Rule className="my-10" />
      <section aria-labelledby={`resume-${id}-title`} className="flex flex-col gap-6">
        <h2 id={`resume-${id}-title`} className="font-display text-heading-2">
          {title}
        </h2>
        {children}
      </section>
    </>
  );
}
