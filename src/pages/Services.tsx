import { Link } from 'react-router-dom';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { ROUTES } from '@/constants/routes';
import { SERVICES } from '@/constants/services';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function Services() {
  usePageTitle('Services');
  return (
    <main className="bg-ivory pb-24 pt-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Heading level={1}>Services</Heading>
          <p className="mt-4 text-body text-espresso/75">
            Professional makeup artistry tailored to the occasion and to you.
            Pricing is available on enquiry.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.name}
              className="border border-espresso/10 bg-ivory p-8 transition-colors hover:border-bronze/30"
            >
              <h2 className="font-heading text-h3 text-espresso">
                {service.name}
              </h2>
              <p className="mt-3 text-body leading-relaxed text-espresso/75">
                {service.description}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-bronze">
                  Contact us for pricing
                </span>
                <Link
                  to={`${ROUTES.CONTACT}?service=${encodeURIComponent(service.name)}`}
                  className="text-sm font-medium text-espresso underline decoration-bronze/50 underline-offset-4 hover:decoration-bronze"
                >
                  Enquire
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}
