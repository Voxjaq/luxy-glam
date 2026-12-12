import { cn } from '@/utils/cn';

interface SkeletonProps {
  className?: string;
}

/**
 * Reusable pulse skeleton. Respects prefers-reduced-motion via global CSS.
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-sm bg-espresso/10',
        className
      )}
      aria-hidden="true"
    />
  );
}
