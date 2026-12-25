import { Button } from '@/components/shared/Button';
import { cn } from '@/utils/cn';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  message = 'We couldn’t load this content. Please try again.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-rose/20 bg-rose/5 px-8 py-12 text-center',
        className
      )}
      role="alert"
    >
      <p className="text-body text-espresso/80">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-6">
          Try again
        </Button>
      )}
    </div>
  );
}
