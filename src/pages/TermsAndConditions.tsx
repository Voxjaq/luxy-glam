import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { SITE } from '@/constants/site';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function TermsAndConditions() {
  usePageTitle('Terms & Conditions');
  return (
    <main className="bg-ivory pb-24 pt-12">
      <Container>
        <article className="mx-auto max-w-3xl">
          <Heading level={1}>Terms & Conditions</Heading>
          <p className="mt-2 text-sm text-espresso/55">
            Last updated: 24 December 2026
          </p>

          <div className="mt-10 space-y-8 text-body leading-relaxed text-espresso/85">
            <section>
              <h2 className="font-heading text-h3 text-espresso">1. Introduction and acceptance</h2>
              <p className="mt-3">
                By using the {SITE.businessName} website you agree to these Terms
                & Conditions. If you do not agree, please do not use the site.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">2. Description of website and services</h2>
              <p className="mt-3">
                This website provides information about professional makeup
                artistry services offered by {SITE.businessName} and allows
                visitors to submit enquiries.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">3. Enquiries and appointment requests</h2>
              <p className="mt-3">
                Submitting an enquiry does not create a booking or contract. All
                appointments are confirmed separately by {SITE.businessName} via
                WhatsApp, phone or email.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">4. Booking confirmation procedure</h2>
              <p className="mt-3">
                [TO BE CONFIRMED BY BUSINESS] — the exact process by which a
                booking becomes confirmed (e.g. written confirmation, deposit).
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">5. Pricing and payment</h2>
              <p className="mt-3">
                Prices are available on enquiry. [TO BE CONFIRMED BY BUSINESS —
                payment methods, deposit requirements and final payment timing].
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">6. Cancellation and rescheduling</h2>
              <p className="mt-3">
                [TO BE CONFIRMED BY BUSINESS — cancellation windows, fees and
                rescheduling policy].
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">7. Customer responsibilities</h2>
              <p className="mt-3">
                Clients are responsible for providing accurate information about
                the occasion, any allergies or skin conditions, and arriving on
                time for scheduled appointments.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">8. Photographs and intellectual property</h2>
              <p className="mt-3">
                Photographs of finished looks may be used by {SITE.businessName}
                for portfolio and marketing purposes only when the client has
                given permission. All website content, branding and imagery remain
                the property of {SITE.businessName} or its licensors.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">9. Use of website content</h2>
              <p className="mt-3">
                You may view and share links to pages on this website for personal,
                non-commercial purposes. You may not copy, reproduce or exploit
                content for commercial use without prior written consent.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">10. Third-party links</h2>
              <p className="mt-3">
                This website may contain links to third-party sites (for example
                Instagram or WhatsApp). We are not responsible for the content or
                privacy practices of those sites.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">11. Website availability</h2>
              <p className="mt-3">
                We aim to keep the website available but do not guarantee
                uninterrupted access. We may suspend or modify the site at any
                time.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">12. Limitation of liability</h2>
              <p className="mt-3">
                To the fullest extent permitted by applicable law, {SITE.businessName}
                shall not be liable for any indirect or consequential loss arising
                from use of this website. Nothing in these terms excludes liability
                that cannot be excluded under Ghanaian law.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">13. Changes to terms</h2>
              <p className="mt-3">
                We may update these Terms from time to time. The revised version
                will be posted on this page with an updated date.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">14. Contact</h2>
              <p className="mt-3">
                Questions about these Terms may be directed to:
                <br />
                {SITE.businessName}
                {SITE.email && <><br />Email: {SITE.email}</>}
                {SITE.phone && <><br />Phone: {SITE.phone}</>}
              </p>
              <p className="mt-4 text-sm text-espresso/55">
                These terms have not been legally reviewed. [TO BE CONFIRMED BY BUSINESS]
              </p>
            </section>
          </div>
        </article>
      </Container>
    </main>
  );
}
