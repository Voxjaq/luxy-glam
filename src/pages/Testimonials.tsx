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
    <main className="bg-ivory pb-24 pt-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Heading level={1}>Testimonials</Heading>
          <p className="mt-4 text-body text-espresso/75">
            Honest words from clients who trusted Luxy Glam with their most
            important moments.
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
