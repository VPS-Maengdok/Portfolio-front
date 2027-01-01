import type { ReactNode } from 'react';

export default function QuotePanel({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 w-full max-w-wizard border border-highlight bg-canvas p-5 sm:p-8 lg:p-10">
      {children}
    </div>
  );
}
