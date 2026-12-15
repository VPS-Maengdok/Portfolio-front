import { Link } from '@/i18n/navigation';
import type { ComponentProps, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentProps<'button'>, keyof CommonProps> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<ComponentProps<typeof Link>, keyof CommonProps | 'href'> & {
    href: ComponentProps<typeof Link>['href'];
  };

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-5 py-2 text-body font-semibold no-underline transition-colors duration-fast ease-standard disabled:cursor-not-allowed disabled:opacity-60 aria-disabled:cursor-not-allowed aria-disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary:
    'border-accent bg-accent text-on-accent hover:bg-transparent hover:text-accent',
  secondary:
    'border-border-strong bg-transparent text-fg hover:bg-surface-raised',
  ghost: 'border-transparent bg-transparent text-fg hover:bg-surface-raised',
};

export default function Button(props: ButtonAsButton | ButtonAsLink) {
  if (props.href !== undefined) {
    const { variant = 'primary', className = '', children, ...rest } = props;
    return (
      <Link {...rest} className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </Link>
    );
  }

  const { variant = 'primary', className = '', children, ...rest } = props;
  return (
    <button
      type="button"
      {...rest}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
