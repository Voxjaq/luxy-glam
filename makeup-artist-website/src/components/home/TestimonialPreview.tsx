import { Link } from 'react-router-dom';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { ROUTES } from '@/constants/routes';

/**
 * Only published + permission_granted testimonials will appear here
 * once Supabase is connected. For now we show a refined empty state.
 */
export function TestimonialPreview() {
  return (
    <section className="bg-nude/30 py-20 md:py-28">
      <Container>
        <div className="mb-10 text-center">
          <Heading level={2}>Kind Words from Our Clients.</Heading>
          <p className="mx-auto mt-3 max-w-md text-body text-espresso/70">
            Real experiences from clients who trusted Luxy Glam with their
            special moments.
          </p>
        </div>

        {/* Empty state — no fabricated reviews */}
        <div className="mx-auto max-w-lg border border-espresso/10 bg-ivory px-8 py-12 text-center">
          <p className="font-heading text-h4 text-espresso/60">
            Client experiences will appear here soon.
          </p>
          <p className="mt-3 text-sm text-espresso/50">
            We only publish reviews with explicit permission.
          </p>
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
