import type { ComponentProps, ReactNode } from 'react';

type FieldControlProps = {
  id: string;
  'aria-describedby'?: string;
  'aria-invalid'?: true;
  'aria-required'?: true;
};

type FieldProps = {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
};

const control =
  'min-h-11 w-full rounded-md border border-border-strong bg-surface px-3 py-2 text-body text-fg placeholder:text-fg-muted aria-invalid:border-accent disabled:cursor-not-allowed disabled:opacity-60';

export function Field({
  id,
  label,
  hint,
  error,
  required = false,
  className = '',
  children,
}: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-body font-semibold text-fg">
        {label}
        {required ? (
          <span aria-hidden="true" className="ms-1 text-accent">
            {'*'}
          </span>
        ) : null}
      </label>
      {hint ? (
        <p id={hintId} className="text-caption text-fg-muted">
          {hint}
        </p>
      ) : null}
      {children({
        id,
        'aria-describedby': describedBy,
        'aria-invalid': error ? true : undefined,
        'aria-required': required ? true : undefined,
      })}
      {error ? (
        <p id={errorId} role="alert" className="text-caption font-medium text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput({ className = '', ...rest }: ComponentProps<'input'>) {
  return <input type="text" {...rest} className={`${control} ${className}`} />;
}

export function TextArea({ className = '', ...rest }: ComponentProps<'textarea'>) {
  return <textarea rows={5} {...rest} className={`${control} ${className}`} />;
}

export function SelectInput({ className = '', ...rest }: ComponentProps<'select'>) {
  return <select {...rest} className={`${control} ${className}`} />;
}

type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
  id: string;
  inputClassName?: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
};

export function Checkbox({
  id,
  label,
  hint,
  error,
  className = '',
  inputClassName = 'accent-accent',
  ...rest
}: CheckboxProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label
        htmlFor={id}
        className="flex min-h-11 cursor-pointer items-center gap-3 text-body text-fg"
      >
        <input
          {...rest}
          id={id}
          type="checkbox"
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className={`size-5 shrink-0 ${inputClassName}`}
        />
        <span>{label}</span>
      </label>
      {hint ? (
        <p id={hintId} className="ps-8 text-caption text-fg-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="ps-8 text-caption font-medium text-accent"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
