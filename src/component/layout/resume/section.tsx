import Rule from '@/component/ui/rule';
import type { ReactNode } from 'react';

type ResumeSectionProps = {
  id: string;
  title: string;
  splittable?: boolean;
  children: ReactNode;
};

export default function ResumeSection({
  id,
  title,
  splittable = false,
  children,
}: ResumeSectionProps) {
  return (
    <>
      <div className="my-10 print:break-after-avoid">
        <Rule />
      </div>
      <section
        aria-labelledby={`resume-${id}-title`}
        className={`relative print:pb-[10pt] ${splittable ? '' : 'print:break-inside-avoid'}`}
      >
        <h2
          id={`resume-${id}-title`}
          className="mb-[1.2rem] font-display text-[1.9rem] font-medium leading-[1.1] [&:lang(ko)]:leading-[1.3] print:border-b-[0.5pt] print:border-border print:text-[15pt] print:break-after-avoid"
        >
          {title}
        </h2>
        {children}
      </section>
    </>
  );
}
