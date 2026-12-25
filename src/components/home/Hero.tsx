import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PhotoWall } from '@/components/hero/PhotoWall';
import { PORTFOLIO, portfolioImageUrl } from '@/constants/portfolio';
import { ROUTES } from '@/constants/routes';
import { STUDIO_IMAGES, studioImageUrl } from '@/constants/studioImages';

const WALL_SIZE = 10;

/** Real work comes first. Studio still lifes fill whatever space is left. */
function wallUrls() {
  const work = PORTFOLIO.slice(0, WALL_SIZE).map((item) => portfolioImageUrl(item, 'small'));
  const sharp = window.innerWidth >= 768 && window.devicePixelRatio > 1;
  const studio = STUDIO_IMAGES.map((name) => studioImageUrl(name, sharp ? 768 : 400));
  return [...work, ...studio].slice(0, WALL_SIZE);
}

export function Hero() {
  // Worked out once, so the wall does not restart when the window is resized.
  const [urls] = useState(wallUrls);

  return (
    <section className="relative isolate flex h-[calc(100svh-4rem)] max-h-[900px] min-h-[600px] items-center justify-center overflow-hidden bg-ivory lg:h-[calc(100svh-5rem)]">
      <PhotoWall urls={urls} />

      {/* Soft light behind the words, and faded sides */}
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />

      <div className="rise-in relative z-10 px-6 text-center">
        <h1 className="font-heading text-[2.75rem] leading-[1.05] tracking-tight text-espresso sm:text-6xl lg:text-7xl">
          Your beauty.
          <br />
          Your moment.
          <br />
          <em>Our artistry.</em>
        </h1>
        <p className="mx-auto mt-5 max-w-sm text-base leading-relaxed text-espresso sm:text-lg">
          Professional makeup artistry for weddings, celebrations and life’s most
          memorable occasions.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-x-7 gap-y-3 sm:flex-row">
          <Link
            to={ROUTES.CONTACT}
            className="inline-flex min-h-13 items-center rounded-lg bg-espresso px-7 text-base font-medium text-ivory transition-colors hover:bg-espresso/85"
          >
            Book an appointment
          </Link>
          <Link
            to={ROUTES.PORTFOLIO}
            className="inline-flex min-h-11 items-center text-base text-espresso underline decoration-espresso/50 underline-offset-8 hover:decoration-espresso"
          >
            Explore our work
          </Link>
        </div>
      </div>
    </section>
  );
}
