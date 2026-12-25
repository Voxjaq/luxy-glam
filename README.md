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

Copy `.env.example` to `.env.local` and fill in:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=      # the anon or publishable key, never the secret one
VITE_TURNSTILE_SITE_KEY=
```

Until all three are set, the enquiry form says it is not open yet. It never pretends to send.

## Supabase setup

1. Create a Supabase project.
2. Install the Supabase CLI, then in this folder run:
   ```bash
   npx supabase login
   npx supabase link --project-ref <project-ref>
   npx supabase db push --include-seed        # tables, access rules, photo storage, services
   npx supabase functions deploy submit-enquiry
   ```
3. Create a Turnstile widget (free) in the Cloudflare dashboard for the site's domain. Put the site key in `VITE_TURNSTILE_SITE_KEY` and store the secret key with:
   ```bash
   npx supabase secrets set TURNSTILE_SECRET_KEY=<secret>
   ```
   Supabase gives the function its own URL and service key. Do not set those yourself.
4. In the Supabase dashboard, open Authentication > Sign In / Providers and turn off new sign-ups.

### First admin

1. Supabase dashboard > Authentication > Users > Add user (email and password).
2. In the SQL editor, run:
   ```sql
   UPDATE public.profiles SET role = 'admin'
   WHERE id = (SELECT id FROM auth.users WHERE email = '<their email>');
   ```
3. Sign in at `/admin/login`.

New accounts are never admins until step 2. If they forget their password, set a new one from the same Users page.

**If the older migrations were already used on a live project:** every account made before this version is an admin. Check the `profiles` table and set anyone who should not be to `editor`.

## How it works

- **Public pages** read published photos and reviews from Supabase with plain `fetch` (`src/lib/publicApi.ts`). The full Supabase library loads only on admin pages, which keeps the public site small.
- **Enquiries** go to the `submit-enquiry` function. It checks the details, checks Turnstile, allows 5 per hour from one connection, then saves. They appear in `/admin`. No email is sent when one arrives.
- **Photos** are saved at 1600px and 720px. The browser shrinks them before upload, which also removes hidden location data.
- **Homepage wall** (`src/components/hero/curvedWall.ts`) is drawn with plain WebGL. It pauses when off screen, has a pause button, and stays still for people who ask for less motion.
- **Still lifes** in `public/studio` are original 3D renders made with `art/still-lifes.py` (Blender's `bpy` package). They stand in for photos and never show a person.
- **Contact details** are set in `src/constants/site.ts`. Services are in `src/constants/services.ts`. The `services` and `site_settings` tables exist but the site does not read them yet.

## Pages

**Public**
- `/` — Homepage (Hero, Intro, Portfolio preview, Services, Testimonials, CTA)
- `/portfolio` — Full gallery with category filters
- `/services` — Service list (pricing: “Contact us for pricing”)
- `/testimonials` — Client reviews (only published + permission_granted)
- `/contact` — Enquiry form + WhatsApp
- `/privacy` · `/terms` — Legal pages
- Custom 404

**Admin** (signed-in admins only)
- `/admin/login`
- `/admin` — Enquiries: read, set status, reply, delete
- `/admin/portfolio` — Portfolio CRUD
- `/admin/testimonials` — Testimonial CRUD

## Important Rules

- Never invent prices, testimonials, awards or contact details.
- Enquiries insert **only** via the Edge Function (service role).
- RLS is the security boundary — route concealment is not security.
- Contact details stay hidden until the business supplies the real ones.

## Deploy

- Frontend → Vercel (connect the repo, set env vars)
- Backend → Supabase Cloud
- `vercel.json` already includes SPA rewrites + security headers

## Placeholders still requiring business input

See `PLACEHOLDERS.md`.
