// Call-focused landing pages for Google Ads, served at /lp/<slug>.
// To add one (e.g. "alaska-cruises"), copy an entry and change the slug, text
// and photos. Match the headline to the ad's headline. Only make claims the
// business has confirmed: no prices, discounts or opening hours unless real.

import { changeFaqs } from "./booking-help";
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
  galleryTitle?: string;
  gallery?: ImageSlot[];
  /** Plain-language facts shown in place of a gallery. */
  notice?: { title: string; points: string[] };
  faqs: { q: string; a: string }[];
  closing: string;
};

const pick = (...n: number[]) => n.map((i) => changeFaqs[i]);

const changeNotice = {
  title: "Before you call",
  points: [
    "We're an independent travel agency, not an airline.",
    "You can also ask your airline or the site you booked with. Some changes there are free.",
    "If we charge a service fee, we'll tell you the amount before you agree.",
  ],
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
      { q: "Can you change a ticket I bought somewhere else?", a: "Often, but not always. It depends on the airline and how the ticket was issued. We'll tell you if only the airline or original seller can change it." },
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
  {
    slug: "flight-changes",
    metaTitle: "Change a Flight by Phone",
    metaDescription: "Call Karaflys, an independent travel agency, for help changing a flight's date, time or route.",
    eyebrow: "Flight changes by phone",
    title: "Plans changed? So can your flight.",
    lead: "Tell an agent your new dates. We'll check what your ticket allows and give you the full cost before you decide.",
    hero: images.changesHero,
    helpTitle: "What we can sort out on the call",
    help: [
      { title: "New date or time", body: "See which flights you can move to and any fare difference." },
      { title: "New route", body: "Change your destination, departure city or connection." },
      { title: "Seats and bags", body: "Choose seats or add bags on a flight that's already booked." },
    ],
    ready: ["Your confirmation number", "The name on the ticket", "The new dates or flights you want"],
    notice: changeNotice,
    faqs: pick(0, 1, 2),
    closing: "Ready to change your flight?",
  },
  {
    slug: "cancellations",
    metaTitle: "Cancel a Flight by Phone",
    metaDescription: "Call Karaflys, an independent travel agency, to find out what canceling your flight means for refunds and credits.",
    eyebrow: "Flight cancellations by phone",
    title: "Can't make the trip? Check before you cancel.",
    lead: "An agent will go through whether your ticket gets a refund, a credit or neither, so you can decide with the facts.",
    hero: images.cancelHero,
    helpTitle: "What we can sort out on the call",
    help: [
      { title: "Refund or credit", body: "What your fare rules say you'd get back, and how." },
      { title: "Cancel or change", body: "Compare canceling with moving the trip to another date." },
      { title: "Canceled by the airline", body: "Look at a refund or another flight to get you there." },
    ],
    ready: ["Your confirmation number", "The name on the ticket", "When and where you booked"],
    notice: {
      title: "Good to know before you cancel",
      points: [
        "Booked directly with an airline in the last 24 hours, at least a week before departure? You may be able to cancel with the airline for a full refund.",
        "If the airline canceled your flight and you don't travel, you're generally owed a refund. You can request it from the airline at no charge.",
        "We're an independent travel agency. If we charge a service fee, we'll tell you the amount before you agree.",
      ],
    },
    faqs: pick(0, 2, 1),
    closing: "Want to check before you cancel?",
  },
  {
    slug: "name-corrections",
    metaTitle: "Correct a Name on a Flight Ticket",
    metaDescription: "Call Karaflys, an independent travel agency, for help correcting a name on an airline ticket.",
    eyebrow: "Ticket name corrections by phone",
    title: "Wrong name on your ticket? Let's fix it early.",
    lead: "A typo or an old last name can cause trouble at the airport. An agent will check what your airline allows.",
    hero: images.nameHero,
    helpTitle: "What we can sort out on the call",
    help: [
      { title: "Typos", body: "Misspelled, swapped or missing letters." },
      { title: "Missing names", body: "A middle name, second last name or suffix." },
      { title: "Legal name changes", body: "A new name after marriage, divorce or a court order." },
    ],
    ready: ["Your confirmation number", "The name as printed on the ticket", "The name as shown on your ID"],
    notice: changeNotice,
    faqs: pick(5, 0, 2),
    closing: "Ready to fix the name on your ticket?",
  },
  {
    slug: "same-day-flights",
    metaTitle: "Same-Day Flight Changes by Phone",
    metaDescription: "Call Karaflys, an independent travel agency, about switching to an earlier or later flight today.",
    eyebrow: "Same-day flight changes",
    title: "Need a different flight today?",
    lead: "Earlier, later or a new route. Tell an agent where you need to be and we'll check what's still available.",
    hero: images.sameDayHero,
    helpTitle: "What we can sort out on the call",
    help: [
      { title: "Earlier or later", body: "See which of today's flights your ticket can switch to." },
      { title: "Missed or canceled", body: "Look for another way there after a disruption." },
      { title: "Last-minute tickets", body: "Compare new flights when switching isn't possible." },
    ],
    ready: ["Your confirmation number", "Where you are now", "When you need to arrive"],
    notice: {
      title: "Already at the airport?",
      points: [
        "Try the airline's app or desk too. They can often switch you the fastest, and sometimes for free.",
        "Same-day seats are limited and not every ticket can be switched.",
        "We're an independent travel agency. If we charge a service fee, we'll tell you the amount before you agree.",
      ],
    },
    faqs: pick(0, 1, 2),
    closing: "Need to fly today?",
  },
];

export const getLanding = (slug: string) => landings.find((l) => l.slug === slug);
