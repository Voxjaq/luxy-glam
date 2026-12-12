import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Container } from '@/components/shared/Container';
import { Heading } from '@/components/shared/Heading';
import { Input } from '@/components/shared/Input';
import { Textarea } from '@/components/shared/Textarea';
import { Select } from '@/components/shared/Select';
import { Button } from '@/components/shared/Button';
import { SITE } from '@/constants/site';

const SERVICE_OPTIONS = [
  { value: 'Bridal Makeup', label: 'Bridal Makeup' },
  { value: 'Soft Glam', label: 'Soft Glam' },
  { value: 'Full Glam', label: 'Full Glam' },
  { value: 'Traditional & Cultural', label: 'Traditional & Cultural' },
  { value: 'Photoshoot & Editorial', label: 'Photoshoot & Editorial' },
  { value: 'Special Occasions', label: 'Special Occasions' },
  { value: 'Other', label: 'Other / Not sure yet' },
];

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const whatsappUrl = `https://wa.me/${SITE.whatsapp.replace('+', '')}?text=${encodeURIComponent(
    'Hello Luxy Glam, I would like to enquire about a makeup appointment.'
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Phase 5 will wire this to the Supabase Edge Function.
    // For now we show a clear success message after a short delay.
    setStatus('submitting');
    setTimeout(() => setStatus('success'), 800);
  };

  return (
    <main className="bg-ivory pb-24 pt-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Heading level={1}>Contact</Heading>
          <p className="mt-4 text-body text-espresso/75">
            Tell us about your occasion and we will be in touch shortly.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-12 lg:grid-cols-5">
          {/* Contact details */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-h4 text-espresso">Get in touch</h2>
            <ul className="mt-6 space-y-4 text-sm text-espresso/80">
              <li>
                <span className="block text-xs font-medium uppercase tracking-wider text-espresso/50">
                  WhatsApp
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-espresso hover:text-bronze"
                >
                  <MessageCircle className="h-4 w-4" />
                  Message us on WhatsApp
                </a>
              </li>
              <li>
                <span className="block text-xs font-medium uppercase tracking-wider text-espresso/50">
                  Phone
                </span>
                <a href={`tel:${SITE.phone}`} className="mt-1 block hover:text-bronze">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <span className="block text-xs font-medium uppercase tracking-wider text-espresso/50">
                  Email
                </span>
                <a href={`mailto:${SITE.email}`} className="mt-1 block hover:text-bronze">
                  {SITE.email}
                </a>
              </li>
              <li>
                <span className="block text-xs font-medium uppercase tracking-wider text-espresso/50">
                  Instagram
                </span>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block hover:text-bronze"
                >
                  @luxyglam
                </a>
              </li>
            </ul>
            <p className="mt-8 text-xs leading-relaxed text-espresso/50">
              Contact details shown above are placeholders. Replace them with
              the final business numbers and handles before going live.
            </p>
          </div>

          {/* Enquiry form */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="border border-bronze/30 bg-nude/30 px-8 py-12 text-center">
                <p className="font-heading text-h3 text-espresso">Thank you</p>
                <p className="mt-3 text-body text-espresso/75">
                  Your enquiry has been received. We’ll be in touch shortly.
                </p>
                <p className="mt-2 text-sm text-espresso/55">
                  This does not confirm an appointment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <Input
                  id="fullName"
                  label="Full name"
                  required
                  placeholder="Your full name"
                />
                <Input
                  id="email"
                  label="Email"
                  type="email"
                  required
                  placeholder="you@example.com"
                />
                <Input
                  id="phone"
                  label="Phone"
                  type="tel"
                  required
                  placeholder="+233..."
                />
                <Select
                  id="service"
                  label="Service of interest"
                  options={SERVICE_OPTIONS}
                  placeholder="Select a service"
                />
                <Input
                  id="eventDate"
                  label="Event date (optional)"
                  type="date"
                />
                <Textarea
                  id="message"
                  label="Message"
                  required
                  placeholder="Tell us a little about the occasion and any preferences..."
                  rows={5}
                />
                {/* Honeypot */}
                <div className="absolute left-[-9999px]" aria-hidden="true">
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                <Button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full sm:w-auto"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send Enquiry'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </main>
  );
}
