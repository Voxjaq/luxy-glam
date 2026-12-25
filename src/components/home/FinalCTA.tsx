import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { StudioPicture } from '@/components/shared/StudioPicture';
import { ROUTES } from '@/constants/routes';
import { WHATSAPP_URL } from '@/constants/site';

export function FinalCTA() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="grid overflow-hidden rounded-2xl bg-nude md:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-16 lg:py-28">
            <Heading level={2} className="lg:text-6xl">Ready for your moment?</Heading>
            <p className="mt-4 text-lg text-espresso/80">Let’s create a look you’ll love.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex min-h-13 items-center rounded-lg bg-espresso px-7 font-medium text-ivory transition-colors hover:bg-espresso/85"
              >
                Send an enquiry
              </Link>
              {WHATSAPP_URL && (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 underline decoration-espresso/50 underline-offset-8 hover:decoration-espresso"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              )}
            </div>
          </div>
          <div className="relative h-64 md:h-auto">
            <StudioPicture
              name="satinrose"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
