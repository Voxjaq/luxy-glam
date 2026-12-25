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
    'bg-espresso text-ivory hover:bg-espresso/85',
  secondary:
    'bg-rose text-ivory hover:bg-rose/85',
  ghost:
    'bg-transparent text-espresso hover:bg-nude/40',
  outline:
    'border border-espresso/25 text-espresso hover:border-espresso/50 bg-transparent',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'min-h-12 px-6 py-3 text-base',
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
        'inline-flex items-center justify-center rounded-lg font-medium tracking-wide transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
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
