import { Link } from 'react-router-dom';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { ROUTES } from '@/constants/routes';

const SERVICES = [
  {
    name: 'Bridal Makeup',
    description:
      'Timeless, camera-ready looks designed for your wedding day and the celebrations that surround it.',
  },
  {
    name: 'Soft Glam',
    description:
      'Effortless, luminous makeup that enhances your natural features for daytime events and intimate gatherings.',
  },
  {
    name: 'Full Glam',
    description:
      'Bold, polished and statement-making looks for evenings, parties and special nights out.',
  },
  {
    name: 'Traditional & Cultural',
    description:
      'Makeup that honours cultural heritage while remaining refined and modern.',
  },
  {
    name: 'Photoshoot & Editorial',
    description:
      'Creative, high-definition makeup tailored for studio and outdoor photography.',
  },
  {
    name: 'Special Occasions',
    description:
      'Custom looks for birthdays, engagements, graduations and every moment in between.',
  },
];

export function ServicesPreview() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="mb-12 text-center">
          <Heading level={2}>Makeup for Every Occasion.</Heading>
          <p className="mx-auto mt-3 max-w-xl text-body text-espresso/70">
            From soft everyday glam to full bridal artistry — we create looks
            that feel intentional and uniquely yours.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.name}
              className="border border-espresso/10 bg-ivory p-6 transition-colors hover:border-bronze/40"
            >
              <h3 className="font-heading text-h4 text-espresso">
                {service.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-espresso/70">
                {service.description}
              </p>
              <p className="mt-4 text-xs font-medium uppercase tracking-wider text-bronze">
                Contact us for pricing
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to={ROUTES.SERVICES}
            className="inline-flex items-center justify-center border border-espresso/25 px-6 py-3 text-sm font-medium text-espresso transition-colors hover:border-espresso/50"
          >
            View all services
          </Link>
        </div>
      </Container>
    </section>
  );
}
