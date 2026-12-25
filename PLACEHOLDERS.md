# Needed from Luxy Glam before launch

The site hides contact details that are not set, so nothing false is shown meanwhile.

## Contact details: `src/constants/site.ts`

| Field | Example | Notes |
|-------|---------|-------|
| `phone`, `whatsapp` | `+233201234567` | International format |
| `email` | | Earlier draft had `hello@luxyglam.com`, never confirmed |
| `instagram` | `https://instagram.com/name` | Earlier draft had `luxyglam`, never confirmed |
| `location` | `East Legon, Accra` | |

## Domain

`https://luxyglam.com` is assumed in `public/robots.txt` and `public/sitemap.xml`. Confirm the business owns it, or change both.

## Photos

- **Homepage:** nothing to upload. The moving wall uses the portfolio photos and fills any gaps with the studio still lifes in `public/studio`. With 10 or more photos it is all real work.
- **Portfolio:** files in `public/portfolio`, listed in `src/constants/portfolio.ts`. Only add with the client's permission.

## Reviews

Real reviews go in `src/constants/testimonials.ts`, with the client's permission.

## Legal pages (must be filled in before launch)

Search for `TO BE CONFIRMED` in:
- `src/pages/TermsAndConditions.tsx`: how a booking is confirmed, payment and deposit, cancellation
- `src/pages/PrivacyPolicy.tsx`: who is responsible for clients' data

The Privacy page says the site is hosted on Vercel. Change that if it is hosted elsewhere. Neither page has had a legal review.

## Pricing

All services say "Contact us for pricing". No prices are invented.
