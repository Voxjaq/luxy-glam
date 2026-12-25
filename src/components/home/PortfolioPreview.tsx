import { Link } from 'react-router-dom';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { PortfolioImage } from '@/components/portfolio/PortfolioImage';
import { ROUTES } from '@/constants/routes';
import type { PortfolioItem } from '@/lib/types';

/** Up to four published photos, featured ones first. Hidden until there are photos. */
export function PortfolioPreview({ items }: { items: PortfolioItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="bg-ivory pt-20 md:pt-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading level={2} className="lg:text-6xl">A glimpse of our work</Heading>
          <Link
            to={ROUTES.PORTFOLIO}
            className="inline-flex min-h-11 items-center underline decoration-espresso/50 underline-offset-8 hover:decoration-espresso"
          >
            View full portfolio
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
          {items.slice(0, 4).map((item) => (
            <li key={item.id}>
              <Link to={ROUTES.PORTFOLIO} className="group block">
                <span className="block aspect-3/4 overflow-hidden rounded-xl bg-nude">
                  <PortfolioImage item={item} />
                </span>
                <span className="mt-3 block font-medium group-hover:underline">{item.title}</span>
                <span className="block text-sm text-espresso/70">{item.category}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
