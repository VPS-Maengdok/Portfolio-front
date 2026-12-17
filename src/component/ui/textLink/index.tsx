import { Link } from '@/i18n/navigation';
import type { ComponentProps, ReactNode } from 'react';

type TextLinkProps = {
  href: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<'a'>, 'href' | 'className' | 'children'>;

const classes =
  'text-highlight underline underline-offset-4 decoration-1 transition-colors duration-fast ease-standard hover:text-accent';

export default function TextLink({
  href,
  external = false,
  className = '',
  children,
  ...rest
}: TextLinkProps) {
  if (external) {
    return (
      <a
        {...rest}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${classes} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <Link {...rest} href={href} className={`${classes} ${className}`}>
      {children}
    </Link>
  );
}
