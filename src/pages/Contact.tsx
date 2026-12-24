import type { ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EnquiryForm } from '@/components/contact/EnquiryForm';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { INSTAGRAM_HANDLE, SITE, WHATSAPP_URL } from '@/constants/site';
import { usePageTitle } from '@/hooks/usePageTitle';

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wider text-espresso/60">{label}</dt>
      <dd className="mt-1 text-body text-espresso">{children}</dd>
    </div>
  );
}

const link = 'inline-block py-1 underline decoration-bronze/50 underline-offset-4 hover:decoration-bronze';

export default function Contact() {
  usePageTitle('Contact');
  const [params] = useSearchParams();
  const hasDetails = Boolean(
    WHATSAPP_URL || SITE.phone || SITE.email || SITE.instagram || SITE.location
  );

  return (
    <main className="bg-ivory pb-24 pt-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Heading level={1}>Contact</Heading>
          <p className="mt-4 text-body text-espresso/75">
            Tell us about your occasion and we will be in touch shortly.
          </p>
        </div>

        <div className={hasDetails ? 'mx-auto mt-14 grid max-w-5xl gap-12 lg:grid-cols-5' : 'mx-auto mt-14 max-w-2xl'}>
          {hasDetails && (
            <div className="lg:col-span-2">
              <h2 className="font-heading text-h4 text-espresso">Get in touch</h2>
              <dl className="mt-6 space-y-4">
                {WHATSAPP_URL && (
                  <Detail label="WhatsApp">
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={link}>
                      Message us on WhatsApp
                    </a>
                  </Detail>
                )}
                {SITE.phone && (
                  <Detail label="Phone">
                    <a href={`tel:${SITE.phone}`} className={link}>{SITE.phone}</a>
                  </Detail>
                )}
                {SITE.email && (
                  <Detail label="Email">
                    <a href={`mailto:${SITE.email}`} className={link}>{SITE.email}</a>
                  </Detail>
                )}
                {SITE.instagram && (
                  <Detail label="Instagram">
                    <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={link}>
                      {INSTAGRAM_HANDLE}
                    </a>
                  </Detail>
                )}
                {SITE.location && <Detail label="Location">{SITE.location}</Detail>}
              </dl>
            </div>
          )}

          <div className="lg:col-span-3">
            <EnquiryForm initialService={params.get('service')} />
          </div>
        </div>
      </Container>
    </main>
  );
}
