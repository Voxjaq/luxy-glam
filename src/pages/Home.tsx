import { FinalCTA } from '@/components/home/FinalCTA';
import { Hero } from '@/components/home/Hero';
import { Intro } from '@/components/home/Intro';
import { PortfolioPreview } from '@/components/home/PortfolioPreview';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { TestimonialPreview } from '@/components/home/TestimonialPreview';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function Home() {
  usePageTitle();

  return (
    <main>
      <Hero />
      <Intro />
      <ServicesPreview />
      <PortfolioPreview />
      <TestimonialPreview />
      <FinalCTA />
    </main>
  );
}
