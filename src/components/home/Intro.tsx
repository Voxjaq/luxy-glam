import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';

export function Intro() {
  return (
    <section className="bg-ivory py-20 md:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <Heading level={2} className="lg:text-6xl">Beauty with intention.</Heading>
          <div className="max-w-xl space-y-5 text-lg leading-relaxed text-espresso/80">
            <p>
              At Luxy Glam we believe every look should feel personal, refined and
              true to you. From soft natural glam to full editorial statements, we
              approach each client with care, precision and a deep respect for the
              moment you are creating.
            </p>
            <p>
              Whether you are preparing for your wedding day, a special celebration
              or a photoshoot, our focus is the same: to enhance your natural
              beauty and leave you feeling confident and radiant.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
