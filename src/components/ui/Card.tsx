import * as React from 'react';
import { cn } from '@/src/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'inset';
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-jb-card border border-jb-border p-4 transition-all',
          variant === 'default' && 'bg-jb-surface',
          variant === 'elevated' && 'bg-jb-surface-2 neo-shadow',
          variant === 'inset' && 'bg-jb-surface neo-inset border-transparent',
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';

export { Card };
