import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  asChild?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-bronze text-ivory hover:opacity-90 focus-visible:ring-bronze',
  secondary:
    'bg-espresso text-ivory hover:opacity-90 focus-visible:ring-espresso',
  ghost:
    'bg-transparent text-espresso hover:bg-nude/40 focus-visible:ring-bronze',
  outline:
    'border border-espresso/25 text-espresso hover:border-espresso/50 bg-transparent focus-visible:ring-bronze',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-3.5 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium tracking-wide transition-opacity disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
