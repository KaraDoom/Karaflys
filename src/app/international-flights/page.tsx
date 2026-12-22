import { FaqJsonLd, ServicePage } from "@/components/ServicePage";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "International Flights",
  description:
    "Help booking international flights from the US: routes, connections, multi-city trips and cabin choices explained by a Karaflys travel advisor. Call +1 (855) 253-3640.",
  path: "/international-flights",
});

const faqs = [
  {
    q: "Is Karaflys an airline?",
    a: "No. Karaflys is an independent travel agency. We help you find and book flights operated by airlines; we are not affiliated with or acting on behalf of any airline.",
  },
  {
    q: "Can you help with multi-city or open-jaw trips?",
    a: "Yes. Trips that fly into one city and home from another, or that include several stops, are a good reason to talk to us.",
  },
  {
    q: "Can you change or cancel a flight I've already booked?",
    a: "Often, yes. See our Flight Changes page, or call us with your confirmation number. We'll tell you the full cost before you agree to anything.",
  },
  {
    q: "What details do I need to share?",
    a: "Your departure city, destination, rough dates, number of travelers and any cabin or timing preferences. Please don't send passport or payment details through the website form.",
  },
  {
    q: "Do you handle visas or entry requirements?",
    a: "Entry rules are set by each country and can change. We can point you to official sources, but travelers are responsible for checking passport validity, visas and health requirements for every country on their route.",
  },
];

export default function FlightsPage() {
  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <ServicePage
        slug="flights"
        service="flights"
        hero={{
          eyebrow: "International flights",
          title: "International flights, planned with care",
          lead: "From a simple round trip to a multi-city itinerary, we help you find routes and connections that make sense for your trip.",
          image: images.flightsHero,
        }}
        intro={{
          eyebrow: "Flying abroad",
          title: "The cheapest fare isn't always the best one",
          body: [
            "Long-haul flights involve trade-offs: tight connections, overnight layovers, baggage rules and change conditions that vary from fare to fare.",
            "We look beyond the headline price, explain the differences between the options, and help you choose a routing you'll be comfortable with.",
          ],
          image: images.destEurope,
        }}
        helpHeading="How we help with your flights"
        help={[
          { title: "Sensible routings", body: "We weigh total travel time, connection lengths and airports so you're not left with a risky or exhausting itinerary." },
          { title: "Multi-city journeys", body: "Fly into one city and home from another, or string several destinations together in one booking." },
          { title: "Cabin choices", body: "Economy, premium economy, business or first — we set out what each cabin offers on your route so you can decide." },
          { title: "Clear fare rules", body: "Baggage allowances, seat selection and change or cancellation conditions, explained before you book." },
        ]}
        callBand={{
          title: "Planning a trip abroad?",
          body: "Call us with your dates and destination and we'll talk you through the flight options.",
        }}
        faqs={faqs}
        form={{
          heading: "Flight request",
          intro: "Tell us your route and dates, and we'll get back to you with options.",
        }}
      />
    </>
  );
}
