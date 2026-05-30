import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'full';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    
    const variants = {
      primary: 'bg-neutral-900 text-white hover:bg-neutral-800 border border-transparent',
      secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200 border border-transparent',
      outline: 'bg-transparent text-neutral-900 border border-neutral-300 hover:border-neutral-900 hover:bg-neutral-50',
      ghost: 'bg-transparent text-neutral-900 hover:bg-neutral-100 border border-transparent',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs uppercase tracking-widest',
      md: 'px-6 py-3 text-sm uppercase tracking-widest',
      lg: 'px-8 py-4 text-sm uppercase tracking-widest',
      full: 'w-full px-6 py-4 text-sm uppercase tracking-widest',
    };

    return (
      <motion.button
        whileTap={{ scale: 0.98 }}
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-900 disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : children}
      </motion.button>
    );
  }
);
Button.displayName = 'Button';
