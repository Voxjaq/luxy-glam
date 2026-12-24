import { useMemo, useState } from 'react';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ErrorState } from '@/components/feedback/ErrorState';
import { Skeleton } from '@/components/skeletons/Skeleton';
import { Lightbox } from '@/components/portfolio/Lightbox';
import { PortfolioImage } from '@/components/portfolio/PortfolioImage';
import { PORTFOLIO_CATEGORIES, type PortfolioCategory } from '@/constants/categories';
import { useAsync } from '@/hooks/useAsync';
import { usePageTitle } from '@/hooks/usePageTitle';
import { getPortfolio } from '@/lib/publicApi';
import { cn } from '@/utils/cn';

type Filter = PortfolioCategory | 'All';

export default function Portfolio() {
  usePageTitle('Portfolio');
  const { data, loading, error, reload } = useAsync(getPortfolio);
  const [filter, setFilter] = useState<Filter>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = useMemo(() => data ?? [], [data]);
  // Only offer categories that have photos, so no filter leads to an empty page.
  const filters = useMemo<Filter[]>(
    () => ['All', ...PORTFOLIO_CATEGORIES.filter((c) => items.some((i) => i.category === c))],
    [items]
  );
  const visible = filter === 'All' ? items : items.filter((i) => i.category === filter);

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

        {filters.length > 2 && (
          <div className="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
                className={cn(
                  'min-h-11 border px-4 py-2 text-sm font-medium transition-colors',
                  filter === name
                    ? 'border-espresso bg-espresso text-ivory'
                    : 'border-espresso/20 text-espresso hover:border-espresso/40'
                )}
              >
                {name}
              </button>
            ))}
          </div>
        )}

        <div className="mt-12">
          {loading ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {Array.from({ length: 6 }, (_, i) => (
                <Skeleton key={i} className="aspect-[3/4]" />
              ))}
            </div>
          ) : error ? (
            <ErrorState onRetry={reload} className="mx-auto max-w-lg" />
          ) : visible.length === 0 ? (
            <EmptyState
              title="New work is on its way."
              description="Our portfolio is being prepared. Please check back soon."
              className="mx-auto max-w-lg"
            />
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {visible.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    aria-label={`View ${item.title}`}
                    className="block aspect-[3/4] w-full cursor-zoom-in overflow-hidden bg-nude"
                  >
                    <PortfolioImage item={item} />
                  </button>
                  <p className="mt-2 text-sm font-medium text-espresso">{item.title}</p>
                  <p className="text-xs text-espresso/60">{item.category}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>

      {openIndex !== null && (
        <Lightbox
          items={visible}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </main>
  );
}
