import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { PortfolioImage } from '@/components/portfolio/PortfolioImage';
import { ROUTES } from '@/constants/routes';
import { useAsync } from '@/hooks/useAsync';
import { getFeaturedPortfolio } from '@/lib/publicApi';

/** Horizontal gallery of published photos, featured ones first. Hidden until there are photos. */
export function PortfolioPreview() {
  const { data } = useAsync(getFeaturedPortfolio);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollerRef.current) return;
    const amount = scrollerRef.current.clientWidth * 0.75;
    scrollerRef.current.scrollBy({
      left: dir === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  if (!data?.length) return null;

  return (
    <section className="bg-nude/40 py-20 md:py-28">
      <Container>
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Heading level={2}>A Glimpse of Our Work.</Heading>
            <p className="mt-2 text-body text-espresso/70">
              A selection of recent looks created for our clients.
            </p>
          </div>
          <Link
            to={ROUTES.PORTFOLIO}
            className="text-sm font-medium text-espresso underline decoration-bronze/60 underline-offset-4 transition-colors hover:decoration-bronze"
          >
            View full portfolio
          </Link>
        </div>

        {/* Horizontal scroller */}
        <div className="relative">
          <div
            ref={scrollerRef}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            tabIndex={0}
            role="region"
            aria-label="Portfolio preview gallery"
          >
            {data.map((item) => (
              <Link
                key={item.id}
                to={ROUTES.PORTFOLIO}
                className="group relative aspect-[3/4] w-64 shrink-0 overflow-hidden bg-nude sm:w-72"
              >
                <PortfolioImage item={item} />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/80 to-transparent p-4 pt-12 text-sm font-medium text-ivory">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>

          {/* Desktop arrows */}
          <div className="mt-6 hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="flex h-11 w-11 items-center justify-center border border-espresso/20 text-espresso transition-colors hover:border-espresso/40"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              className="flex h-11 w-11 items-center justify-center border border-espresso/20 text-espresso transition-colors hover:border-espresso/40"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
