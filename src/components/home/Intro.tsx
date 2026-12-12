import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';

export function Intro() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Heading level={2}>Beauty with Intention.</Heading>
          <p className="mt-6 text-body leading-relaxed text-espresso/80">
            At Luxy Glam we believe every look should feel personal, refined and
            true to you. From soft natural glam to full editorial statements, we
            approach each client with care, precision and a deep respect for the
            moment you are creating.
          </p>
          <p className="mt-4 text-body leading-relaxed text-espresso/80">
            Whether you are preparing for your wedding day, a special celebration
            or a photoshoot, our focus is the same: to enhance your natural
            beauty and leave you feeling confident and radiant.
          </p>
        </div>
      </Container>
    </section>
  );
}
