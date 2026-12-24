import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { SITE } from '@/constants/site';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function PrivacyPolicy() {
  usePageTitle('Privacy Policy');
  return (
    <main className="bg-ivory pb-24 pt-12">
      <Container>
        <article className="mx-auto max-w-3xl">
          <Heading level={1}>Privacy Policy</Heading>
          <p className="mt-2 text-sm text-espresso/55">
            Last updated: 24 December 2026
          </p>

          <div className="prose prose-espresso mt-10 space-y-8 text-body leading-relaxed text-espresso/85">
            <section>
              <h2 className="font-heading text-h3 text-espresso">1. Introduction</h2>
              <p className="mt-3">
                {SITE.businessName} (“we”, “us”, “our”) respects your privacy.
                This policy explains what personal information we collect through
                this website, how we use it, and your rights. We process data in
                accordance with Ghana’s Data Protection Act, 2012 (Act 843) where
                applicable.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">2. Information we collect</h2>
              <p className="mt-3">
                When you submit an enquiry form we collect:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Full name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Service of interest</li>
                <li>Optional event date</li>
                <li>Message content</li>
              </ul>
              <p className="mt-3">
                We also collect technical data necessary for security (for
                example a scrambled version of your IP address, used only to limit
                spam).
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">3. Purpose of collection</h2>
              <p className="mt-3">
                We use your information solely to respond to your enquiry,
                discuss availability and provide the requested makeup artistry
                services. We do not sell or rent your personal data.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">4. Storage and access</h2>
              <p className="mt-3">
                Enquiry data is stored securely in a Supabase (PostgreSQL)
                database. Access is restricted to authorised administrators of
                {SITE.businessName} only. Data is transmitted over HTTPS.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">5. Third-party processors</h2>
              <p className="mt-3">
                We use the following processors to operate the website:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Supabase — database, authentication and storage</li>
                <li>Vercel — website hosting</li>
                <li>Cloudflare — spam protection (Turnstile)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">6. Retention</h2>
              <p className="mt-3">
                We retain enquiry records for as long as necessary to provide
                services and for legitimate business or legal purposes. You may
                request deletion at any time.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">7. Your rights</h2>
              <p className="mt-3">
                Under applicable law you may have the right to access, correct,
                delete or restrict processing of your personal data. To exercise
                these rights, contact us using the details below.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">8. Contact for privacy concerns</h2>
              <p className="mt-3">
                Data controller: {SITE.businessName}
                {SITE.email && <><br />Email: {SITE.email}</>}
                {SITE.phone && <><br />Phone: {SITE.phone}</>}
              </p>
              <p className="mt-3 text-sm text-espresso/55">
                [TO BE CONFIRMED BY BUSINESS — final data controller identity and
                contact details]
              </p>
            </section>
          </div>
        </article>
      </Container>
    </main>
  );
}
