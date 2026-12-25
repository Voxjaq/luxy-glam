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
      <dt className="text-sm text-espresso/70">{label}</dt>
      <dd className="mt-1 text-body text-espresso">{children}</dd>
    </div>
  );
}

const link = 'inline-block py-1 underline decoration-bronze/50 underline-offset-4 hover:decoration-bronze';

export default function Contact() {
  usePageTitle('Contact');
  const [params] = useSearchParams();

  return (
    <main className="bg-ivory pb-24 pt-12 lg:pt-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Heading level={1}>Tell us about your moment</Heading>
            <p className="mt-6 max-w-md text-lg text-espresso/80">
              Send a few details about your occasion and we will be in touch
              shortly to talk through the look and the date.
            </p>
            <p className="mt-4 max-w-md text-espresso/70">
              An enquiry is not a booking. Every appointment is confirmed with you
              directly.
            </p>
              <dl className="mt-12 space-y-4">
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

          <div className="rounded-2xl bg-nude/50 p-5 sm:p-8 lg:p-10">
            <EnquiryForm initialService={params.get('service')} />
          </div>
        </div>
      </Container>
    </main>
  );
}
