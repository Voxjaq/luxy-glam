import type { Testimonial } from '@/lib/types';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between border border-espresso/10 bg-ivory p-8">
      <blockquote className="whitespace-pre-line font-heading text-lg leading-relaxed text-espresso">
        “{testimonial.review}”
      </blockquote>
      <figcaption className="mt-6 text-sm">
        <span className="font-medium text-espresso">{testimonial.client_name}</span>
        {testimonial.service && (
          <span className="block text-espresso/60">{testimonial.service}</span>
        )}
      </figcaption>
    </figure>
  );
}
