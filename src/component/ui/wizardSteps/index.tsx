import type { ReactNode } from 'react';
import './style.css';

export default function WizardSteps({
  steps,
  current,
  label,
  doneLabel,
}: {
  steps: { id: string; label: ReactNode }[];
  current: number;
  label: string;
  doneLabel: string;
}) {
  return (
    <ol className="wizard-steps" role="list" aria-label={label}>
      {steps.map(({ id, label: stepLabel }, index) => (
        <li
          key={id}
          data-state={index < current ? 'done' : index === current ? 'current' : 'next'}
          aria-current={index === current ? 'step' : undefined}
        >
          <span aria-hidden="true">{index + 1}</span> {stepLabel}
          {index < current ? <span className="sr-only"> {doneLabel}</span> : null}
        </li>
      ))}
    </ol>
  );
}
