// Single source of truth for verified business information.
// Only add facts here that the business has confirmed.

export const site = {
  name: "Karaflys",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://karaflys.com").replace(/\/$/, ""),
  phoneDisplay: "+1 (855) 253-3640",
  phoneHref: "tel:+18552533640",
  phoneE164: "+18552533640",
  email: "bookings@karaflys.com",
  market: "United States",
  tagline: "Cruises, international flights and vacation packages, arranged for you.",
  description:
    "Karaflys is a travel agency serving travelers across the United States, helping plan and book cruises, international flights and international vacation packages, and helping with changes to existing flights.",
} as const;

export const nav = [
  { href: "/cruises", label: "Cruises" },
  { href: "/international-flights", label: "Flights" },
  { href: "/vacation-packages", label: "Vacations" },
  { href: "/flight-changes", label: "Flight Changes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const services = [
  { value: "cruise", label: "Cruise booking" },
  { value: "flights", label: "International flights" },
  { value: "vacation-package", label: "International vacation package" },
  { value: "other", label: "Change, cancel or other" },
] as const;

export type ServiceValue = (typeof services)[number]["value"];
