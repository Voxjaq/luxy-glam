/**
 * Site-level constants for Luxy Glam.
 *
 * Contact details are `null` until the business confirms them. The site hides
 * anything that is null, so visitors never see a fake number or a dead link.
 * Fill in the real values here; nothing else needs to change.
 */
interface SiteDetails {
  businessName: string;
  description: string;
  /** International format, e.g. '+233201234567' */
  phone: string | null;
  /** International format, e.g. '+233201234567' */
  whatsapp: string | null;
  email: string | null;
  /** Full link, e.g. 'https://instagram.com/name' */
  instagram: string | null;
  /** Shown on the Contact page, e.g. 'East Legon, Accra' */
  location: string | null;
  /** Main homepage photo. Put the file in public/images, e.g. '/images/hero.jpg' */
  heroImage: string | null;
}

export const SITE: SiteDetails = {
  businessName: 'Luxy Glam',
  description:
    'Professional makeup artistry for weddings, celebrations and life’s most memorable occasions.',
  phone: null,
  whatsapp: null,
  email: null,
  instagram: null,
  location: null,
  heroImage: null,
};

/** WhatsApp chat link with a ready-made first message, or null if no number is set. */
export const WHATSAPP_URL = SITE.whatsapp
  ? `https://wa.me/${SITE.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
      'Hello Luxy Glam, I would like to enquire about a makeup appointment.'
    )}`
  : null;

/** '@name' taken from the Instagram link. */
export const INSTAGRAM_HANDLE = SITE.instagram
  ? `@${SITE.instagram.replace(/\/+$/, '').split('/').pop()}`
  : null;
