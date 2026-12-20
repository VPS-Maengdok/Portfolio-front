import type { ReactNode } from 'react';
import './style.css';

type ProcessStep = {
  id: string;
  title: ReactNode;
  text: ReactNode;
};

export default function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="process-steps" role="list">
      {steps.map(({ id, title, text }) => (
        <li key={id}>
          <b>{title}</b>
          {text}
        </li>
      ))}
    </ol>
  );
}
