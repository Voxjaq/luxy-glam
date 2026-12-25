import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { StudioPicture } from '@/components/shared/StudioPicture';
import { ROUTES } from '@/constants/routes';
import { SERVICES } from '@/constants/services';
import { SERVICE_IMAGES } from '@/constants/studioImages';
import { cn } from '@/utils/cn';

/** Lookbook of services: choosing one opens its text and changes the picture. */
export function ServicesPreview() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-espresso py-20 text-ivory md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-5 border-b border-ivory/15 pb-10 md:flex-row md:items-end">
          <Heading level={2} className="text-ivory lg:text-6xl">Makeup for every occasion</Heading>
          <p className="max-w-sm text-ivory/75 md:text-right">
            From soft everyday glam to full bridal artistry, we create looks that
            feel intentional and uniquely yours.
          </p>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-20">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-ivory/10 md:aspect-4/5">
            {SERVICES.map((s, i) => (
              <StudioPicture
                key={s.name}
                name={SERVICE_IMAGES[s.name]}
                sizes="(min-width: 768px) 50vw, 100vw"
                className={cn(
                  'absolute inset-0 h-full w-full transition-opacity duration-500',
                  i === open ? 'opacity-100' : 'opacity-0'
                )}
              />
            ))}
          </div>

          <div className="self-center">
            <ul>
              {SERVICES.map((s, i) => (
                <li key={s.name} className="border-b border-ivory/15">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={i === open}
                      aria-controls={`service-${i}`}
                      onClick={() => setOpen(i)}
                      className={cn(
                        'flex w-full items-center justify-between gap-4 py-4 text-left font-heading text-2xl transition-colors lg:text-3xl',
                        i === open ? 'text-ivory' : 'text-ivory/60 hover:text-ivory'
                      )}
                    >
                      {s.name}
                      {i === open ? <Minus className="h-5 w-5 shrink-0" /> : <Plus className="h-5 w-5 shrink-0" />}
                    </button>
                  </h3>
                  <div id={`service-${i}`} hidden={i !== open} className="pb-6">
                    <p className="max-w-md text-ivory/75">{s.summary}</p>
                    <Link
                      to={`${ROUTES.CONTACT}?service=${encodeURIComponent(s.name)}`}
                      className="mt-3 inline-flex min-h-11 items-center underline decoration-bronze underline-offset-8 hover:decoration-ivory"
                    >
                      Enquire for pricing
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
