import type { Testimonial } from '@/constants/testimonials';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-2xl bg-nude/50 p-8 lg:p-10">
      <blockquote className="whitespace-pre-line font-heading text-2xl leading-snug text-espresso">
        “{testimonial.review}”
      </blockquote>
      <figcaption className="mt-6 text-sm">
        <span className="font-medium text-espresso">{testimonial.clientName}</span>
        {testimonial.service && (
          <span className="block text-espresso/70">{testimonial.service}</span>
        )}
      </figcaption>
    </figure>
  );
}
