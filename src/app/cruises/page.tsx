import { FaqJsonLd, ServicePage } from "@/components/ServicePage";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cruise Bookings",
  description:
    "Book your next cruise with help from Karaflys. Ocean and river cruises, itineraries and cabins matched to how you like to travel. Call +1 (855) 253-3640.",
  path: "/cruises",
});

const faqs = [
  {
    q: "Can you help if I've never been on a cruise before?",
    a: "Yes. First-time cruisers often have the most questions — about ship size, cabin types, what's included and how shore days work. We'll go through them with you before you choose.",
  },
  {
    q: "What do I need to tell you to get started?",
    a: "Roughly where you'd like to sail, when you can travel, how many people are going and anything important to you, such as a balcony, a particular departure port or traveling with children.",
  },
  {
    q: "Is everything included in the cruise fare?",
    a: "It depends on the cruise line and fare. Items such as gratuities, drinks packages, specialty dining, shore excursions, flights and port taxes may be extra. We'll explain what is and isn't included for each option.",
  },
  {
    q: "Can you arrange flights to the departure port?",
    a: "Yes. Tell us where you're flying from and we can look at flights that get you to the port with sensible time to spare.",
  },
];

export default function CruisesPage() {
  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <ServicePage
        slug="cruises"
        service="cruise"
        hero={{
          eyebrow: "Cruise bookings",
          title: "Find the cruise that suits the way you travel",
          lead: "Ocean voyages, river journeys and everything in between. Tell us what you're looking for and we'll help you choose the ship, itinerary and cabin.",
          image: images.cruisesHero,
        }}
        intro={{
          eyebrow: "Planning a cruise",
          title: "So many ships, so many itineraries",
          body: [
            "Choosing a cruise means weighing up the cruise line's style, the route, the time of year, the cabin and what's really included in the fare. It's a lot to compare on your own.",
            "We listen to what matters to you — relaxed sea days, busy port calls, family activities or a quieter ship — and narrow the choice to options worth considering.",
          ],
          image: images.destMediterranean,
        }}
        helpHeading="What we look after on your cruise"
        help={[
          { title: "Choosing the itinerary", body: "Caribbean, Mediterranean, Alaska, Northern Europe and beyond — we compare routes, ports and season with you." },
          { title: "Picking the right cabin", body: "Inside, ocean view, balcony or suite: we explain the differences in space, location on the ship and price." },
          { title: "Getting to the ship", body: "Flights to the departure port and, where you want it, a hotel night beforehand so you're not racing to board." },
          { title: "Understanding the fare", body: "What's included, what's extra and the deposit, payment and cancellation terms — set out clearly before you book." },
        ]}
        callBand={{
          title: "Talk through your cruise options",
          body: "Call a Karaflys travel advisor and tell us where you'd like to sail.",
        }}
        faqs={faqs}
        form={{
          heading: "Cruise request",
          intro: "Tell us where and when you'd like to sail, and we'll come back to you with options.",
        }}
      />
    </>
  );
}
