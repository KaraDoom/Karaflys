# Before you advertise

## Must do

- [ ] **Email delivery**: create a Resend account, verify `karaflys.com` as a
      sending domain (add the SPF/DKIM DNS records Resend gives you), create
      an API key, and set `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL` in Netlify.
      Redeploy, submit a test enquiry, and confirm it arrives at
      bookings@karaflys.com.
- [ ] **Lead storage (recommended)**: create a Supabase project, run
      `docs/supabase.sql`, and set `SUPABASE_URL` and
      `SUPABASE_SERVICE_ROLE_KEY` in Netlify. This keeps a record even if an
      email is missed, and stores click IDs for offline conversion uploads.
- [ ] **Photography**: add licensed photos to `public/images` and set them in
      `src/lib/images.ts`.
- [ ] **Custom domain**: connect `karaflys.com` in Netlify after reviewing
      existing DNS records (keep MX/email records intact).
- [ ] **Analytics**: create the GTM container, set `NEXT_PUBLIC_GTM_ID`,
      configure GA4 and Google Ads tags as in `docs/CONVERSION-TRACKING.md`,
      and test with Tag Assistant.
- [ ] **Legal review**: have the Privacy Policy and Terms reviewed by a
      lawyer, including your legal entity name, address and governing law.
- [ ] **Seller of Travel registration**: California, Florida, Washington and
      Hawaii require sellers of travel to register, and some require the
      registration number to be shown in advertising and on the website.
      Confirm your obligations and add any required numbers to the footer.
- [ ] **Service claims**: confirm every statement on the site is accurate for
      how you operate (for example, that calls are answered by people, and
      when). Add your phone hours if they're limited.

## Google Ads policy notes for travel

- Make clear you are an independent agency, not an airline or cruise line.
  The flights page FAQ and the Terms already say this; keep ad copy
  consistent.
- Do not use airline, cruise line or hotel trademarks in ad text or as the
  apparent advertiser. Review Google Ads' current travel and
  advertiser-verification policies before launch.
- Ads that lead to a phone number must reach the business shown in the ad.

## After launch

- [ ] Check Search Console: verify the domain and submit `/sitemap.xml`.
- [ ] Run PageSpeed Insights on mobile for the home and service pages.
- [ ] Replace the in-memory rate limit with a shared store (e.g. Upstash
      Redis) if spam gets through.
- [ ] Add genuine customer testimonials (with permission) once you have them.
