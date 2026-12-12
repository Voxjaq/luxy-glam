import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { PORTFOLIO_CATEGORIES } from '@/constants/categories';

export default function Portfolio() {
  return (
    <main className="bg-ivory pb-24 pt-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Heading level={1}>Portfolio</Heading>
          <p className="mt-4 text-body text-espresso/75">
            A curated selection of looks created for our clients. Every image
            reflects the care and artistry we bring to each appointment.
          </p>
        </div>

        {/* Category chips */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            className="bg-espresso px-4 py-2 text-sm font-medium text-ivory"
          >
            All
          </button>
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className="border border-espresso/20 px-4 py-2 text-sm font-medium text-espresso transition-colors hover:border-espresso/40"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Empty state until Supabase is wired */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] bg-gradient-to-br from-nude to-espresso/10"
            />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-espresso/50">
          Portfolio images will appear here once published through the admin
          portal.
        </p>
      </Container>
    </main>
  );
}
