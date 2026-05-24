import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

interface CardProps<T extends ElementType> {
  as?: T;
  children: ReactNode;
  className?: string;
}

type PolymorphicCardProps<T extends ElementType> = CardProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof CardProps<T>>;

export function Card<T extends ElementType = 'div'>({ as, children, className = '', ...props }: PolymorphicCardProps<T>) {
  const Component = as ?? 'div';

  return (
    <Component {...props} className={['card', className].filter(Boolean).join(' ')}>
      {children}
    </Component>
  );
}
