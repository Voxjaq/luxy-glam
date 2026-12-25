import { useCallback, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/shared/Button';
import { Input } from '@/components/shared/Input';
import { Textarea } from '@/components/shared/Textarea';
import { Turnstile } from '@/components/shared/Turnstile';
import { SERVICES } from '@/constants/services';
import {
  ENQUIRIES_READY,
  TURNSTILE_SITE_KEY,
  sendEnquiry,
  type EnquiryResult,
} from '@/lib/publicApi';

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => ({ value: s.name as string, label: s.name as string })),
  { value: 'Other', label: 'Other / Not sure yet' },
];

/** Today in the visitor's own time zone, as YYYY-MM-DD. */
function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

// Keep in step with supabase/functions/submit-enquiry, which checks again.
const schema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your name').max(100, 'That name is too long'),
  email: z.string().trim().email('Please enter a valid email address').max(255),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, 'Please enter a valid phone number'),
  service: z.string(),
  eventDate: z.string().refine((v) => !v || v >= today(), 'Please choose a date that has not passed'),
  message: z
    .string()
    .trim()
    .min(10, 'Please add a few more details')
    .max(2000, 'Please keep this under 2,000 characters'),
  website: z.string(),
});

type FormValues = z.infer<typeof schema>;

const ERRORS: Record<Exclude<EnquiryResult, 'ok'>, string> = {
  rate_limit: 'You have sent several enquiries already. Please try again in an hour.',
  verification: 'The security check did not go through. Please complete it again and resend.',
  failed: 'Your enquiry was not sent. Please check your connection and try again.',
};

export function EnquiryForm({ initialService }: { initialService: string | null }) {
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [checkNumber, setCheckNumber] = useState(0);
  // The same details keep the same key, so a retry on a slow network is saved once.
  const attempt = useRef({ details: '', key: '' });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      service: SERVICE_OPTIONS.some((o) => o.value === initialService) ? initialService! : '',
      eventDate: '',
      message: '',
      website: '',
    },
  });

  const onCheckBlocked = useCallback(
    () => setSendError('The security check could not load. Please refresh the page and try again.'),
    []
  );

  if (!ENQUIRIES_READY) {
    return (
      <p className="py-12 text-center text-lg text-espresso/80">
        Our enquiry form is not open yet. Please check back soon.
      </p>
    );
  }

  if (sent) {
    return (
      <div className="py-12 text-center" role="status">
        <p className="font-heading text-h3 text-espresso">Thank you</p>
        <p className="mt-3 text-body text-espresso/75">
          Your enquiry has been received. We’ll be in touch shortly.
        </p>
        <p className="mt-2 text-sm text-espresso/60">This does not confirm an appointment.</p>
      </div>
    );
  }

  const onSubmit = async (values: FormValues) => {
    if (!token) {
      setSendError('Please complete the security check, then send again.');
      return;
    }
    setSendError(null);

    const details = JSON.stringify(values);
    if (attempt.current.details !== details) {
      attempt.current = { details, key: crypto.randomUUID() };
    }

    const result = await sendEnquiry({
      full_name: values.fullName,
      email: values.email,
      phone: values.phone,
      service_interest: values.service || null,
      event_date: values.eventDate || null,
      message: values.message,
      website: values.website,
      turnstile_token: token,
      idempotency_key: attempt.current.key,
    });

    if (result === 'ok') {
      setSent(true);
      return;
    }
    setSendError(ERRORS[result]);
    // Each check works once, so ask for a new one before the next try.
    setToken(null);
    setCheckNumber((n) => n + 1);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative space-y-5" noValidate>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Service of interest (optional)</legend>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex min-h-11 cursor-pointer items-center rounded-lg border border-espresso/30 bg-ivory px-3.5 text-sm has-checked:border-espresso has-checked:bg-espresso has-checked:text-ivory has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-bronze"
            >
              <input type="radio" value={option.value} className="sr-only" {...register('service')} />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <Input id="eventDate" label="Event date (optional)" type="date" min={today()} error={errors.eventDate?.message} {...register('eventDate')} />
      <Input id="fullName" label="Full name" autoComplete="name" error={errors.fullName?.message} {...register('fullName')} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input id="email" label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
        <Input id="phone" label="Phone or WhatsApp" type="tel" autoComplete="tel" error={errors.phone?.message} {...register('phone')} />
      </div>
      <Textarea
        id="message"
        label="Message"
        rows={5}
        placeholder="Tell us a little about the occasion and any preferences..."
        error={errors.message?.message}
        {...register('message')}
      />
      {/* Hidden field that only bots fill in */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <Turnstile key={checkNumber} siteKey={TURNSTILE_SITE_KEY!} onToken={setToken} onLoadError={onCheckBlocked} />

      {sendError && (
        <p role="alert" className="rounded-lg border border-rose/50 bg-ivory px-4 py-3 text-sm text-espresso">
          {sendError}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Sending…' : 'Send enquiry'}
      </Button>
    </form>
  );
}
