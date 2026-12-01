import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/constants/site';

export function FinalCTA() {
  const whatsappUrl = `https://wa.me/${SITE.whatsapp.replace('+', '')}?text=${encodeURIComponent(
    'Hello Luxy Glam, I would like to enquire about a makeup appointment.'
  )}`;

  return (
    <section className="bg-espresso py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Heading level={2} className="text-ivory">
            Ready for Your Moment?
          </Heading>
          <p className="mt-4 text-lg text-ivory/80">
            Let’s create a look you’ll love.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-bronze px-7 py-3.5 text-sm font-medium text-ivory transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex items-center justify-center border border-ivory/30 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-ivory/60"
            >
              Send an Enquiry
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
