// Call-focused landing pages for Google Ads, served at /lp/<slug>.
// To add one (e.g. "alaska-cruises"), copy an entry and change the slug, text
// and photos. Match the headline to the ad's headline. Only make claims the
// business has confirmed: no prices, discounts or opening hours unless real.

import { images, type ImageSlot } from "./images";

export type Landing = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  hero: ImageSlot;
  helpTitle: string;
  help: { title: string; body: string }[];
  ready: string[];
  galleryTitle: string;
  gallery: ImageSlot[];
  faqs: { q: string; a: string }[];
  closing: string;
};

export const landings: Landing[] = [
  {
    slug: "cruises",
    metaTitle: "Book a Cruise by Phone",
    metaDescription: "Call Karaflys to talk through cruise itineraries, cabins and fares with a travel advisor.",
    eyebrow: "Cruise bookings by phone",
    title: "Book your next cruise over the phone",
    lead: "Tell a travel advisor where and when you'd like to sail. We'll go through ships, routes and cabins with you.",
    hero: images.cruisesHero,
    helpTitle: "What we can sort out on the call",
    help: [
      { title: "Where to sail", body: "Compare Caribbean, Mediterranean, Alaska and other routes for your dates." },
      { title: "Which cabin", body: "Inside, ocean view, balcony or suite, with the differences explained." },
      { title: "What it costs", body: "What the fare includes, what's extra and the cancellation terms." },
    ],
    ready: ["Where you'd like to sail", "Rough travel dates", "How many people are going"],
    galleryTitle: "Popular places to cruise",
    gallery: [images.destCaribbean, images.destMediterranean, images.destAlaska],
    faqs: [
      { q: "I've never been on a cruise. Can you help?", a: "Yes. We'll explain ship sizes, cabin types, what's included and how days in port work before you choose anything." },
      { q: "Can you book flights to the port too?", a: "Yes. Tell us where you're flying from and we can look at flights that reach the port with time to spare." },
      { q: "Are you a cruise line?", a: "No. Karaflys is an independent travel agency. We help you compare and book cruises operated by cruise lines." },
    ],
    closing: "Ready to talk about your cruise?",
  },
  {
    slug: "international-flights",
    metaTitle: "Book International Flights by Phone",
    metaDescription: "Call Karaflys, an independent travel agency, for help with international flight routes, connections and fares.",
    eyebrow: "International flights by phone",
    title: "Book international flights with a real person",
    lead: "Give us your route and dates. A travel advisor will talk you through connections, cabins and fare rules.",
    hero: images.flightsHero,
    helpTitle: "What we can sort out on the call",
    help: [
      { title: "Better routes", body: "Compare total travel time, connection lengths and airports." },
      { title: "Multi-city trips", body: "Fly into one city and home from another, or add several stops." },
      { title: "Fare rules", body: "Baggage, seats, changes and cancellations, explained before you book." },
    ],
    ready: ["Your departure city and destination", "Rough travel dates", "How many people are flying"],
    galleryTitle: "Where are you headed?",
    gallery: [images.destEurope, images.destAsia, images.destMexico],
    faqs: [
      { q: "Are you an airline?", a: "No. Karaflys is an independent travel agency. We're not affiliated with, or acting on behalf of, any airline." },
      { q: "Can you change a ticket I bought somewhere else?", a: "For tickets booked elsewhere, contact the airline or the agency that sold you the ticket. We can help with new bookings." },
      { q: "Do you handle visas?", a: "We can point you to official sources. You're responsible for checking passport, visa and health requirements for every country on your route." },
    ],
    closing: "Ready to talk about your flights?",
  },
  {
    slug: "vacation-packages",
    metaTitle: "Plan a Vacation Package by Phone",
    metaDescription: "Call Karaflys to plan an international vacation package: flights, hotels and transfers in one trip.",
    eyebrow: "Vacation packages by phone",
    title: "Plan your whole vacation in one call",
    lead: "Flights, hotels and transfers, put together around your dates and budget by a travel advisor.",
    hero: images.packagesHero,
    helpTitle: "What we can sort out on the call",
    help: [
      { title: "Flights and hotels", body: "Matched to each other, your style and your budget." },
      { title: "Getting around", body: "Airport transfers and travel between destinations." },
      { title: "What's included", body: "A clear list of what is and isn't covered before you book." },
    ],
    ready: ["Where you'd like to go", "Rough travel dates", "How many people and your budget"],
    galleryTitle: "Ideas to get you started",
    gallery: [images.destCaribbean, images.destMexico, images.destEurope],
    faqs: [
      { q: "What's included in a package?", a: "Usually flights and a place to stay, with transfers or tours if you want them. We'll confirm exactly what's included before you book." },
      { q: "Can I visit more than one place?", a: "Yes. A city stay followed by time on the coast is a good example. Tell us what you have in mind." },
      { q: "Do you plan honeymoons?", a: "Yes. Tell us what you're celebrating and we'll take it into account." },
    ],
    closing: "Ready to plan your vacation?",
  },
];

export const getLanding = (slug: string) => landings.find((l) => l.slug === slug);
