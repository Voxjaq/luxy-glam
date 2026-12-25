import { type ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  title: string;
  description?: string;
  className?: string;
  children?: ReactNode;
}

export function EmptyState({
  title,
  description,
  className,
  children,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-espresso/10 bg-nude/20 px-8 py-14 text-center',
        className
      )}
    >
      <p className="font-heading text-h4 text-espresso/70">{title}</p>
      {description && (
        <p className="mx-auto mt-3 max-w-md text-sm text-espresso/55">
          {description}
        </p>
      )}
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
