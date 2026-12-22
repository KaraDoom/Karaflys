# Karaflys website

Marketing and lead-generation site for **Karaflys** — cruises, international
flights and international vacation packages for US travelers. The main goal
is inbound phone calls (+1 (855) 253-3640), with online enquiries as the
second route.

Built with Next.js (App Router), TypeScript, React and Tailwind CSS v4.
Hosted on Netlify (free plan; commercial use allowed). Also runs on Vercel Pro or any Node.js host.

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/cruises` | Cruises |
| `/international-flights` | International Flights |
| `/vacation-packages` | Vacation Packages |
| `/flight-changes` | Changes, cancellations, name corrections. Text in `src/lib/booking-help.ts` |
| `/about` | About Karaflys |
| `/contact` | Contact |
| `/lp/cruises`, `/lp/international-flights`, `/lp/vacation-packages`, `/lp/flight-changes`, `/lp/cancellations`, `/lp/name-corrections`, `/lp/same-day-flights` | Call-focused Google Ads landing pages (not indexed, not in the sitemap). Edit in `src/lib/landing.ts`. |
| `/privacy-policy` | Privacy Policy |
| `/terms-and-conditions` | Terms and Conditions |

Plus `/sitemap.xml`, `/robots.txt`, an Open Graph image and a 404 page.

## Features

- Phone number in the header, hero and service-page call bands, and a sticky
  call bar on mobile. Every `tel:` link pushes a `phone_click` event with its
  location.
- Enquiry form on every service page, home and contact, with accessible
  labels and error messages.
- `POST /api/enquiry`: server-side validation, honeypot and minimum fill time
  spam checks, per-IP rate limiting, refuses card/passport numbers, sends an
  email via Resend and optionally stores the lead in Supabase. It only
  reports success if the email was sent or the lead stored.
- First-touch UTM and click-ID capture (`gclid`, `gbraid`, `wbraid`,
  `fbclid`) plus landing page and referrer, attached to each enquiry.
- Google Tag Manager with Consent Mode v2 and a cookie banner. GA4 and Google
  Ads are configured inside GTM — see `docs/CONVERSION-TRACKING.md`.
- Per-page titles, descriptions, canonical URLs and Open Graph data;
  `TravelAgency` structured data limited to confirmed business details;
  preview deploys are blocked in robots.txt.

## Local development

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev
```

`npm run build` runs the production build and type checks.

## Environment variables

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://karaflys.com` |
| `NEXT_PUBLIC_GTM_ID` | For analytics | `GTM-XXXXXXX`. Nothing loads until it is set. |
| `RESEND_API_KEY` | For email | Server only. |
| `ENQUIRY_FROM_EMAIL` | For email | Sender on a domain verified in Resend. |
| `ENQUIRY_TO_EMAIL` | No | Defaults to `bookings@karaflys.com`. |
| `SUPABASE_URL` | Optional | Enables lead storage. |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Server only. Never prefix with `NEXT_PUBLIC_`. |

Only `NEXT_PUBLIC_*` variables reach the browser. Secrets are read only in
`src/lib/server/*`, which imports `server-only` so the build fails if they
are ever pulled into client code.

If neither email nor Supabase is configured, the form returns an honest
error asking the visitor to call, and no conversion is recorded.

## Project structure

```
src/
  app/                 routes, metadata, sitemap, robots, API
  components/          UI (header, footer, forms, sections)
  lib/                 site facts, analytics, attribution, validation
  lib/server/          email/database delivery, rate limiting (server only)
docs/
  CONVERSION-TRACKING.md
  LAUNCH-CHECKLIST.md
  supabase.sql
public/images/         your own photos go here; current photo sources are listed in its README
```

## Content rules

Business facts live in `src/lib/site.ts`. Don't add prices, promotions,
reviews, partnerships or credentials unless they are real and confirmed.
