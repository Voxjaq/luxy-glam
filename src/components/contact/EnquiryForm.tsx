import type { FormEvent } from 'react';
import { Button } from '@/components/shared/Button';
import { Input } from '@/components/shared/Input';
import { Textarea } from '@/components/shared/Textarea';
import { SERVICES } from '@/constants/services';
import { SITE, whatsappUrl } from '@/constants/site';

const NOT_SURE = 'Not sure yet';
const SERVICE_OPTIONS: string[] = [...SERVICES.map((s) => s.name), NOT_SURE];

/** Today in the visitor's own time zone, as YYYY-MM-DD. */
function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

/** '2027-02-14' becomes '14 February 2027'. */
function readableDate(value: string) {
  return new Date(`${value}T00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function writeMessage(form: FormData) {
  const read = (name: string) => String(form.get(name) ?? '').trim();
  const service = read('service');
  const date = read('eventDate');

  return [
    `Hello ${SITE.businessName}, my name is ${read('fullName')}.`,
    service && `Service: ${service}`,
    date && `Date: ${readableDate(date)}`,
    read('message'),
  ]
    .filter(Boolean)
    .join('\n');
}

/** Turns the visitor's details into a WhatsApp message. Nothing is saved by the site. */
export function EnquiryForm({ initialService }: { initialService: string | null }) {
  if (!SITE.whatsapp) {
    return (
      <p className="py-12 text-center text-lg text-espresso/80">
        Our enquiry form is not open yet. Please check back soon.
      </p>
    );
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = whatsappUrl(writeMessage(new FormData(e.currentTarget)));
    if (!url) return;
    // Some phones and in-app browsers block new tabs, so fall back to this one.
    const tab = window.open(url, '_blank');
    if (tab) tab.opener = null;
    else window.location.href = url;
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Service of interest (optional)</legend>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((name) => (
            <label
              key={name}
              className="flex min-h-11 cursor-pointer items-center rounded-lg border border-espresso/30 bg-ivory px-3.5 text-sm has-checked:border-espresso has-checked:bg-espresso has-checked:text-ivory has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-bronze"
            >
              <input
                type="radio"
                name="service"
                value={name}
                defaultChecked={name === initialService}
                className="sr-only"
              />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <Input id="eventDate" name="eventDate" label="Event date (optional)" type="date" min={today()} />
      <Input id="fullName" name="fullName" label="Your name" autoComplete="name" required pattern=".*\S.*" title="Please enter your name" maxLength={100} />
      <Textarea
        id="message"
        name="message"
        label="Message (optional)"
        rows={5}
        maxLength={1000}
        placeholder="Tell us a little about the occasion and any preferences..."
      />
      <Button type="submit" className="w-full">
        Continue on WhatsApp
      </Button>
      <p className="text-sm text-espresso/70">
        WhatsApp opens with your message ready. You can check it before you send it.
      </p>
    </form>
  );
}
