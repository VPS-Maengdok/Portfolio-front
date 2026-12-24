import type { ReactNode } from 'react';

type PillProps = {
  tone?: 'plain' | 'on';
  children: ReactNode;
};

const tones = {
  plain: 'border-border text-fg-muted',
  on: 'border-support text-support',
} as const;

export default function Pill({ tone = 'plain', children }: PillProps) {
  return (
    <span
      className={`inline-block rounded-pill border px-[0.8rem] py-[0.15rem] text-[0.8rem] font-normal leading-[1.7] ${tones[tone]}`}
    >
      {tone === 'on' ? (
        <span aria-hidden="true" className="mr-[0.4rem] text-[0.6rem]">
          {'●'}
        </span>
      ) : null}
      {children}
    </span>
  );
}
