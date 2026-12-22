# Conversion tracking setup

The site pushes events to the Google Tag Manager `dataLayer`. GA4 and Google
Ads tags are configured **inside GTM**, so no measurement IDs live in code.
Only the GTM container ID is set, through `NEXT_PUBLIC_GTM_ID`.

## Events the site sends

| Event | When it fires | Parameters |
|---|---|---|
| `phone_click` | Any tap/click on a `tel:` link | `click_location`, `page_path` |
| `generate_lead` | Only after the server confirms the enquiry was emailed or stored | `service_requested`, `page_path` |
| `consent_update` | Visitor accepts or declines cookies | `consent_choice` |

`click_location` values:

| Value | Where |
|---|---|
| `header` | Header phone number / mobile "Call now" |
| `hero_home`, `hero_cruises`, `hero_flights`, `hero_packages`, `hero_about`, `hero_contact` | Hero call buttons |
| `lp_<page>_header`, `_hero`, `_closing`, `_sticky` | Ad landing pages, e.g. `lp_cruises_hero` |
| `popup`, `home_changes`, `hero_changes`, `service_changes` | Corner pop-up; flight-changes section and page |
| `sticky_mobile` | Fixed mobile call bar |
| `service_cruises`, `service_flights`, `service_packages` | Call band on each service page |
| `band_home`, `band_about` | Call bands on home and about |
| `enquiry_aside`, `footer`, `form_success_*`, `not_found` | Other placements |

**A `phone_click` is not a phone call.** It is a click on the number. Use it
as a secondary signal only. Count real calls with Google Ads call reporting
or a call-tracking provider (see below).

## Consent

Consent Mode v2 defaults to `denied` for `ad_storage`, `ad_user_data`,
`ad_personalization` and `analytics_storage` until the visitor accepts.
`url_passthrough` and `ads_data_redaction` are on. Google can model
conversions from consented and unconsented traffic. If your lawyer confirms
an opt-out model is acceptable for US-only traffic, change the defaults in
`src/components/Analytics.tsx`.

## GTM container setup

1. **Variables** → New → Data Layer Variable: `click_location`,
   `service_requested`, `page_path`.
2. **Triggers** → Custom Event: `phone_click`; Custom Event: `generate_lead`.
3. **GA4**: Google tag with your GA4 measurement ID (All Pages). GA4 Event tags
   for `phone_click` and `generate_lead`, passing the variables as event
   parameters. Mark `generate_lead` as a key event in GA4.
4. **Google Ads**: Conversion Linker tag (All Pages). Google Ads Conversion
   Tracking tags:
   - "Website enquiry" → trigger `generate_lead` (primary conversion).
   - "Website phone click" → trigger `phone_click` (set as **secondary**
     so it doesn't drive bidding).
5. Preview with Tag Assistant, test a phone click and a real form submission,
   then publish the container.

## Conversion tracking checklist

- [ ] **Website phone clicks** — GTM tag on `phone_click`, secondary conversion.
- [ ] **Google forwarding-number calls** — In Google Ads, create a "Calls from
      a website" conversion using a Google forwarding number. Add the
      website call snippet through GTM and replace the number on the page
      (the number swap targets `+1 (855) 253-3640`). Set a minimum call length
      (e.g. 60–90 seconds) that represents a real enquiry.
- [ ] **Calls from ads** — Add call assets with the business number and
      enable call reporting; create a "Calls from ads" conversion with the
      same minimum duration.
- [ ] **Qualified calls** — Duration alone is a rough proxy. For true
      qualification, use a call-tracking provider that supports Google Ads
      integration, or import qualified calls as offline conversions.
- [ ] **Form submissions** — `generate_lead` (fires only on server-confirmed
      delivery). Primary conversion.
- [ ] **Confirmed bookings** — Each stored enquiry keeps its `gclid` /
      `gbraid` / `wbraid`. When an enquiry becomes a booking, upload it to
      Google Ads as an offline conversion (with value) using the click ID.
      Set the Supabase `status` to `booked` to keep a record.
- [ ] Choose which conversions are **primary** (used for bidding): normally
      qualified calls, enquiries and, once volume allows, bookings.
- [ ] Enable **enhanced conversions for leads** once consent and the privacy
      policy are confirmed.
