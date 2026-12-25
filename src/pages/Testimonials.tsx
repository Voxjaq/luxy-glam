import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ErrorState } from '@/components/feedback/ErrorState';
import { Skeleton } from '@/components/skeletons/Skeleton';
import { TestimonialCard } from '@/components/testimonials/TestimonialCard';
import { useAsync } from '@/hooks/useAsync';
import { usePageTitle } from '@/hooks/usePageTitle';
import { getTestimonials } from '@/lib/publicApi';

export default function Testimonials() {
  usePageTitle('Testimonials');
  const { data, loading, error, reload } = useAsync(getTestimonials);

  return (
    <main className="bg-ivory pb-24 pt-12 lg:pt-20">
      <Container>
        <div className="grid items-end gap-6 border-b border-espresso/15 pb-10 lg:grid-cols-2">
          <Heading level={1}>Kind words</Heading>
          <p className="max-w-md text-lg text-espresso/80 lg:justify-self-end">
            From clients who trusted Luxy Glam with their most important moments.
          </p>
        </div>

        <div className="mt-14">
          {loading ? (
            <div className="grid gap-6 md:grid-cols-2">
              <Skeleton className="h-56" />
              <Skeleton className="h-56" />
            </div>
          ) : error ? (
            <ErrorState onRetry={reload} className="mx-auto max-w-lg" />
          ) : data?.length ? (
            <div className="grid gap-6 md:grid-cols-2">
              {data.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          ) : (
            // Never fabricate reviews
            <EmptyState
              title="Client experiences will appear here soon."
              description="We only publish testimonials when the client has given explicit permission."
              className="mx-auto max-w-lg"
            />
          )}
        </div>
      </Container>
    </main>
  );
}
