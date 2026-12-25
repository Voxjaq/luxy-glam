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
            Last updated: 25 December 2026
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
                This website does not save your details. The enquiry form turns
                what you type into a WhatsApp message on your own device. We
                receive it only if you press send in WhatsApp. That message can
                include:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Your name</li>
                <li>Service of interest</li>
                <li>Event date</li>
                <li>Anything else you write</li>
              </ul>
              <p className="mt-3">
                As with any WhatsApp chat, we also see your phone number and
                profile. The website has no accounts and uses no advertising or
                tracking cookies.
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
                Your message stays in the WhatsApp account of {SITE.businessName},
                where only the people who handle enquiries can read it.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">5. Other companies involved</h2>
              <p className="mt-3">
                These companies handle information under their own privacy policies:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>WhatsApp: carries your enquiry when you send it</li>
                <li>
                  Vercel: hosts this website and handles technical details such as
                  your IP address when you visit
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-h3 text-espresso">6. Retention</h2>
              <p className="mt-3">
                We keep enquiry messages for as long as necessary to provide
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
