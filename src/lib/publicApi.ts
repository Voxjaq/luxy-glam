/**
 * What public pages need from Supabase, using plain fetch.
 * The full Supabase library is only downloaded on admin pages, which keeps
 * the public site small for slow connections.
 */
import type { PortfolioItem, Testimonial } from './types';

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.replace(/\/+$/, '') || null;
export const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || null;
export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || null;

export const PORTFOLIO_BUCKET = 'portfolio-images';

/** False until the three VITE_ settings are filled in. */
export const ENQUIRIES_READY = Boolean(SUPABASE_URL && SUPABASE_KEY && TURNSTILE_SITE_KEY);

async function getRows<T>(query: string, signal: AbortSignal): Promise<T[]> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return [];
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${query}`, {
    headers: { apikey: SUPABASE_KEY },
    signal,
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return (await res.json()) as T[];
}

export const getPortfolio = (signal: AbortSignal) =>
  getRows<PortfolioItem>(
    'portfolio?select=*&published=is.true&order=display_order.asc,created_at.desc',
    signal
  );

export const getFeaturedPortfolio = (signal: AbortSignal) =>
  getRows<PortfolioItem>(
    'portfolio?select=*&published=is.true&order=featured.desc,display_order.asc,created_at.desc&limit=10',
    signal
  );

export const getTestimonials = (signal: AbortSignal) =>
  getRows<Testimonial>(
    'testimonials?select=*&published=is.true&permission_granted=is.true&order=created_at.desc',
    signal
  );

/** Every photo is stored twice: `name.jpg` (full size) and `name_sm.jpg` (small). */
export const smallImagePath = (path: string) => path.replace(/\.jpg$/, '_sm.jpg');

export function portfolioImageUrl(path: string, size: 'full' | 'small'): string {
  const file = size === 'small' ? smallImagePath(path) : path;
  return `${SUPABASE_URL}/storage/v1/object/public/${PORTFOLIO_BUCKET}/${file}`;
}

export interface EnquiryPayload {
  full_name: string;
  email: string;
  phone: string;
  service_interest: string | null;
  event_date: string | null;
  message: string;
  website: string;
  turnstile_token: string;
  idempotency_key: string;
}

export type EnquiryResult = 'ok' | 'rate_limit' | 'verification' | 'failed';

export async function sendEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return 'failed';
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/submit-enquiry`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) return 'ok';
    if (res.status === 429) return 'rate_limit';
    if (res.status === 403) return 'verification';
    return 'failed';
  } catch {
    return 'failed';
  }
}
