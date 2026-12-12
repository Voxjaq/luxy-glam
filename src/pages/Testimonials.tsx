import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';

export default function Testimonials() {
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

        {/* Empty state — never fabricate reviews */}
        <div className="mx-auto mt-16 max-w-lg border border-espresso/10 bg-nude/20 px-10 py-16 text-center">
          <p className="font-heading text-h3 text-espresso/70">
            Client experiences will appear here soon.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-espresso/55">
            We only publish testimonials when the client has given explicit
            permission. Check back shortly.
          </p>
        </div>
      </Container>
    </main>
  );
}
