/**
 * Client reviews, newest first. The homepage shows the first three.
 *
 * Only add real reviews, in the client's own words, with their permission.
 *
 * Example:
 *   { clientName: 'First name', review: 'What they said', service: 'Bridal Makeup' },
 */
export interface Testimonial {
  clientName: string;
  review: string;
  service?: string;
}

export const TESTIMONIALS: Testimonial[] = [];
