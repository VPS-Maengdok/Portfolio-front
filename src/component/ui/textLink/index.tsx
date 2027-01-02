import { Link } from '@/i18n/navigation';
import type { ComponentProps, ReactNode } from 'react';

type TextLinkProps = {
  href: string;
  external?: boolean;
  contact?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<'a'>, 'href' | 'className' | 'children'>;

const classes =
  'text-fg underline decoration-highlight decoration-1 underline-offset-4 transition-colors duration-fast ease-standard hover:text-accent';

export default function TextLink({
  href,
  external = false,
  contact = false,
  className = '',
  children,
  ...rest
}: TextLinkProps) {
  if (contact) {
    return (
      <a {...rest} href={href} className={`${classes} ${className}`}>
        {children}
      </a>
    );
  }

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
