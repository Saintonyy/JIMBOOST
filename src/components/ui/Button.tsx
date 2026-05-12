import * as React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/src/lib/utils';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-jb-red text-white hover:bg-jb-red/90 jb-red-glow',
      secondary: 'bg-jb-surface-2 text-jb-text hover:bg-jb-surface-2/80',
      outline: 'border border-jb-border bg-transparent hover:bg-white/5 text-jb-text',
      ghost: 'bg-transparent hover:bg-white/5 text-jb-text',
      destructive: 'bg-jb-error text-white hover:bg-jb-error/90',
    };

    const sizes = {
      sm: 'h-9 px-4 text-xs',
      md: 'h-12 px-6 text-sm',
      lg: 'h-14 px-8 text-base',
      icon: 'h-10 w-10 flex items-center justify-center p-0',
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'inline-flex items-center justify-center rounded-jb-button font-bold tracking-wider uppercase transition-colors focus:outline-none focus:ring-2 focus:ring-jb-red/50 disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
        ) : null}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
