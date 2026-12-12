import { Hero } from '@/components/home/Hero';
import { Intro } from '@/components/home/Intro';
import { PortfolioPreview } from '@/components/home/PortfolioPreview';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { TestimonialPreview } from '@/components/home/TestimonialPreview';
import { FinalCTA } from '@/components/home/FinalCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <PortfolioPreview />
      <ServicesPreview />
      <TestimonialPreview />
      <FinalCTA />
    </>
  );
}
