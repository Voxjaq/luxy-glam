# Luxy Glam — Professional Makeup Artist Website

Production-ready website for **Luxy Glam**, a professional makeup artist based in Ghana.

**Stack:** React + Vite + TypeScript (strict) + Tailwind CSS + Supabase + Vercel

## Brand

| Token | Hex | Usage |
|-------|-----|-------|
| Espresso | `#211C1B` | Main text, dark sections |
| Nude | `#E9D8CA` | Soft backgrounds |
| Ivory | `#F9F5F0` | Dominant background |
| Bronze | `#B58A68` | Buttons / accents |
| Rose | `#A66D76` | Subtle highlights |

Typography: **Playfair Display** (headings) · **Inter** (body)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Environment

Copy `.env.example` → `.env` and fill:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_TURNSTILE_SITE_KEY=
```

Edge Function secrets (Supabase Dashboard → Edge Functions → Secrets):

```
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
TURNSTILE_SECRET_KEY=
```

## Supabase Setup

1. Create a new Supabase project.
2. Run the migrations in order:
   - `supabase/migrations/20240101000000_init_schema.sql`
   - `supabase/migrations/20240101000001_rls_policies.sql`
3. Run `supabase/seed.sql`.
4. Deploy the Edge Function `submit-enquiry`.
5. Create storage buckets: `portfolio-images`, `testimonial-images` (public-read).

### First Admin Bootstrap

1. Create the artist’s user in Supabase Auth (Dashboard → Authentication → Add User).
2. Run:
   ```sql
   UPDATE public.profiles SET role = 'admin' WHERE id = '<user-uuid>';
   ```
3. Log in at `/admin/login`.

## Pages

**Public**
- `/` — Homepage (Hero, Intro, Portfolio preview, Services, Testimonials, CTA)
- `/portfolio` — Full gallery with category filters
- `/services` — Service list (pricing: “Contact us for pricing”)
- `/testimonials` — Client reviews (only published + permission_granted)
- `/contact` — Enquiry form + WhatsApp
- `/privacy` · `/terms` — Legal pages
- Custom 404

**Admin** (protected in later wiring)
- `/admin/login`
- `/admin` — Dashboard
- `/admin/portfolio` — Portfolio CRUD
- `/admin/testimonials` — Testimonial CRUD

## Important Rules

- Never invent prices, testimonials, awards or contact details.
- Enquiries insert **only** via the Edge Function (service role).
- RLS is the security boundary — route concealment is not security.
- Contact phone / WhatsApp remain placeholders until the business supplies final numbers.

## Deploy

- Frontend → Vercel (connect the repo, set env vars)
- Backend → Supabase Cloud
- `vercel.json` already includes SPA rewrites + security headers

## Placeholders still requiring business input

See `PLACEHOLDERS.md`.
