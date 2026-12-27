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
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border px-6 py-control-y text-control font-medium leading-normal no-underline transition duration-fast ease-standard disabled:cursor-not-allowed disabled:opacity-60 aria-disabled:cursor-not-allowed aria-disabled:opacity-60 hover:-translate-y-px disabled:hover:translate-y-0 aria-disabled:hover:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0';

const variants: Record<Variant, string> = {
  primary:
    'border-accent bg-accent text-on-accent hover:brightness-110',
  secondary:
    'border-border bg-transparent text-fg hover:border-highlight',
  ghost: 'border-transparent bg-transparent text-fg hover:border-highlight',
};

export const buttonClasses = (variant: Variant = 'primary', className = '') =>
  `${base} ${variants[variant]} ${className}`;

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
