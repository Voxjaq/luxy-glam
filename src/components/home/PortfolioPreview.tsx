import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { ROUTES } from '@/constants/routes';

/**
 * Homepage portfolio preview — horizontal scroll gallery.
 * In Phase 5 this will load published items from Supabase.
 * For now it shows elegant empty / placeholder state.
 */
const PLACEHOLDER_ITEMS = [
  { id: '1', title: 'Bridal Soft Glam', category: 'Bridal' },
  { id: '2', title: 'Evening Full Glam', category: 'Full Glam' },
  { id: '3', title: 'Traditional Look', category: 'Traditional' },
  { id: '4', title: 'Photoshoot Editorial', category: 'Photoshoots' },
  { id: '5', title: 'Special Occasion', category: 'Special Occasions' },
];

export function PortfolioPreview() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollerRef.current) return;
    const amount = scrollerRef.current.clientWidth * 0.75;
    scrollerRef.current.scrollBy({
      left: dir === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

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
            {PLACEHOLDER_ITEMS.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-[3/4] w-64 shrink-0 overflow-hidden bg-espresso/10 sm:w-72"
              >
                {/* Placeholder tile */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-nude to-espresso/20">
                  <span className="text-xs uppercase tracking-widest text-espresso/40">
                    {item.category}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/80 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-sm font-medium text-ivory">{item.title}</p>
                </div>
              </div>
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
