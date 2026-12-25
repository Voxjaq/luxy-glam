import { Link } from 'react-router-dom';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { TestimonialCard } from '@/components/testimonials/TestimonialCard';
import { ROUTES } from '@/constants/routes';
import { useAsync } from '@/hooks/useAsync';
import { getTestimonials } from '@/lib/publicApi';

/** Up to three published reviews. Hidden until there is at least one. */
export function TestimonialPreview() {
  const { data } = useAsync(getTestimonials);
  if (!data?.length) return null;

  return (
    <section className="bg-ivory pt-20 md:pt-28">
      <Container>
        <div className="mb-10">
          <Heading level={2} className="lg:text-6xl">Kind words from our clients</Heading>
        </div>

        <div className="flex flex-col gap-5 md:flex-row">
          {data.slice(0, 3).map((t) => (
            <div key={t.id} className="flex-1">
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Link
            to={ROUTES.TESTIMONIALS}
            className="inline-flex min-h-11 items-center underline decoration-espresso/50 underline-offset-8 hover:decoration-espresso"
          >
            Read more
          </Link>
        </div>
      </Container>
    </section>
  );
}
