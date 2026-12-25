# Luxy Glam — Professional Makeup Artist Website

Production-ready website for **Luxy Glam**, a professional makeup artist based in Ghana.

**Stack:** React + Vite + TypeScript (strict) + Tailwind CSS. No database, accounts or admin pages.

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

## Adding the artist's information

Everything is in the code. Edit the file, then push.

| What | Where |
|------|-------|
| Phone, WhatsApp, email, Instagram, location | `src/constants/site.ts` |
| Portfolio | photos in `public/portfolio`, list in `src/constants/portfolio.ts` |
| Reviews | `src/constants/testimonials.ts` |
| Services | `src/constants/services.ts` |

Each file explains its own format. Remove location data from photos before adding them.

## How it works

- **Enquiries** open WhatsApp with the visitor's details already written. They press send themselves. The site stores nothing. Until a WhatsApp number is set, the form says it is not open yet.
- **Homepage wall** (`src/components/hero/curvedWall.ts`) is drawn with plain WebGL. It pauses when off screen, has a pause button, and stays still for people who ask for less motion.
- **Still lifes** in `public/studio` are original 3D renders made with `art/still-lifes.py` (Blender's `bpy` package). They stand in for photos and never show a person.
- **Contact details, photos and reviews** stay hidden until real ones are added.

## Pages

- `/` — Homepage (Hero, Intro, Portfolio preview, Services, Testimonials, CTA)
- `/portfolio` — Full gallery with category filters
- `/services` — Service list (pricing: “Contact us for pricing”)
- `/testimonials` — Client reviews
- `/contact` — Enquiry form that opens WhatsApp
- `/privacy` · `/terms` — Legal pages
- Custom 404

## Important Rules

- Never invent prices, testimonials, awards or contact details.
- Only add client photos and reviews with the client's permission.
- Contact details stay hidden until the business supplies the real ones.

## Deploy

Connect the repo to Vercel. No settings are needed: `vercel.json` already has the page rewrites and security headers.

## Placeholders still requiring business input

See `PLACEHOLDERS.md`.
