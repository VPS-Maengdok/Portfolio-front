import type { ElementType, ReactNode } from 'react';

type ContainerProps = {
  as?: ElementType;
  size?: 'page' | 'prose' | 'document';
  className?: string;
  children: ReactNode;
};

const sizes = {
  page: 'max-w-page',
  prose: 'max-w-prose',
  document: 'max-w-document',
} as const;

export default function Container({
  as: Tag = 'div',
  size = 'page',
  className = '',
  children,
}: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full px-5 md:px-8 ${sizes[size]} ${className}`}>
      {children}
    </Tag>
  );
}
