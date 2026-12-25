import { Link } from 'react-router-dom';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { StudioPicture } from '@/components/shared/StudioPicture';
import { ROUTES } from '@/constants/routes';
import { SERVICES } from '@/constants/services';
import { SERVICE_IMAGES } from '@/constants/studioImages';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function Services() {
  usePageTitle('Services');
  return (
    <main className="bg-ivory pb-24 pt-12 lg:pt-20">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <Heading level={1}>Services</Heading>
          <p className="max-w-md text-lg text-espresso/80 lg:justify-self-end">
            Professional makeup artistry tailored to the occasion and to you.
            Pricing is available on enquiry.
          </p>
        </div>

        <ul className="mt-12 border-t border-espresso/15 lg:mt-16">
          {SERVICES.map((service) => (
            <li
              key={service.name}
              className="grid gap-6 border-b border-espresso/15 py-8 sm:grid-cols-[12rem_1fr] sm:gap-10 lg:grid-cols-[17rem_1fr_1fr] lg:gap-16 lg:py-10"
            >
              <StudioPicture
                name={SERVICE_IMAGES[service.name]}
                sizes="(min-width: 1024px) 17rem, (min-width: 640px) 12rem, 100vw"
                className="aspect-4/3 w-full rounded-xl sm:row-span-2 sm:aspect-square lg:row-span-1"
              />
              <h2 className="font-heading text-3xl lg:self-center lg:text-4xl">{service.name}</h2>
              <div className="lg:self-center">
                <p className="max-w-lg text-lg leading-relaxed text-espresso/80">{service.description}</p>
                <Link
                  to={`${ROUTES.CONTACT}?service=${encodeURIComponent(service.name)}`}
                  aria-label={`Enquire about ${service.name}`}
                  className="mt-3 inline-flex min-h-11 items-center underline decoration-espresso/50 underline-offset-8 hover:decoration-espresso"
                >
                  Enquire for pricing
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
