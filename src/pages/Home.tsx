import { FinalCTA } from '@/components/home/FinalCTA';
import { Hero } from '@/components/home/Hero';
import { Intro } from '@/components/home/Intro';
import { PortfolioPreview } from '@/components/home/PortfolioPreview';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { TestimonialPreview } from '@/components/home/TestimonialPreview';
import { useAsync } from '@/hooks/useAsync';
import { usePageTitle } from '@/hooks/usePageTitle';
import { getFeaturedPortfolio } from '@/lib/publicApi';
import type { PortfolioItem } from '@/lib/types';

const NO_PHOTOS: PortfolioItem[] = [];

export default function Home() {
  usePageTitle();
  const { data, loading } = useAsync(getFeaturedPortfolio);

  return (
    <main>
      <Hero photos={data ?? (loading ? null : NO_PHOTOS)} />
      <Intro />
      <ServicesPreview />
      <PortfolioPreview items={data ?? NO_PHOTOS} />
      <TestimonialPreview />
      <FinalCTA />
    </main>
  );
}
