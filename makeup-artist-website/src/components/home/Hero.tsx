import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/constants/site';

/**
 * Hero — single dominant image + clear, high-contrast typography.
 * Inspired by editorial luxury beauty direction.
 * Text remains fully legible over the image via dark overlay.
 */
export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] w-full items-end overflow-hidden bg-espresso md:min-h-[90vh]">
      {/* Background image — placeholder path; replace with real hero photo */}
      <div className="absolute inset-0">
        <img
          src="/placeholders/hero-makeup.jpg"
          alt="Professional makeup artistry by Luxy Glam"
          className="h-full w-full object-cover object-center"
          onError={(e) => {
            // Graceful fallback — solid brand colour if image missing
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        {/* Strong dark gradient so text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/30" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-bronze">
            {SITE.businessName}
          </p>
          <h1 className="font-heading text-4xl font-medium leading-tight text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
            Your Beauty.
            <br />
            Your Moment.
            <br />
            <span className="text-bronze">Our Artistry.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/85 sm:text-lg">
            Professional makeup artistry for weddings, celebrations and life’s
            most memorable occasions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex items-center justify-center bg-bronze px-7 py-3.5 text-sm font-medium tracking-wide text-ivory transition-opacity hover:opacity-90"
            >
              Book an Appointment
            </Link>
            <Link
              to={ROUTES.PORTFOLIO}
              className="inline-flex items-center justify-center border border-ivory/40 px-7 py-3.5 text-sm font-medium tracking-wide text-ivory transition-colors hover:border-ivory/70"
            >
              Explore Our Work
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
