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
    <section className="bg-nude/30 py-20 md:py-28">
      <Container>
        <div className="mb-10 text-center">
          <Heading level={2}>Kind Words from Our Clients.</Heading>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {data.slice(0, 3).map((t) => (
            <div key={t.id} className="w-full md:max-w-sm">
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to={ROUTES.TESTIMONIALS}
            className="text-sm font-medium text-espresso underline decoration-bronze/60 underline-offset-4 hover:decoration-bronze"
          >
            Read more testimonials
          </Link>
        </div>
      </Container>
    </section>
  );
}
