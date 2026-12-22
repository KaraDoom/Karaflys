import { FaqJsonLd, ServicePage } from "@/components/ServicePage";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "International Vacation Packages",
  description:
    "International vacation packages built around your dates and budget: flights, hotels and transfers arranged by Karaflys. Call +1 (855) 253-3640 to start planning.",
  path: "/vacation-packages",
});

const faqs = [
  {
    q: "What's included in a vacation package?",
    a: "It depends on your trip. A package usually combines flights and accommodation, and can include transfers, tours or other arrangements. We'll confirm exactly what's included before you book.",
  },
  {
    q: "Can you plan a trip with more than one destination?",
    a: "Yes. Combining two or three places — for example a city stay followed by time on the coast — is one of the most common requests we help with.",
  },
  {
    q: "Do you plan honeymoons and special occasions?",
    a: "Yes. Let us know what you're celebrating and anything that would make the trip special, and we'll take it into account in the options we suggest.",
  },
  {
    q: "How far ahead should I start planning?",
    a: "For popular destinations and peak seasons, earlier is better because the best-located rooms and convenient flights go first. If your dates are close, call us and we'll see what's possible.",
  },
];

export default function PackagesPage() {
  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <ServicePage
        slug="packages"
        service="vacation-package"
        hero={{
          eyebrow: "Vacation packages",
          title: "Your whole trip abroad, put together for you",
          lead: "Flights, places to stay and the arrangements in between, planned around your dates, interests and budget.",
          image: images.packagesHero,
        }}
        intro={{
          eyebrow: "Planning a vacation",
          title: "One plan instead of a dozen bookings",
          body: [
            "A great trip abroad has a lot of moving parts. Flights need to line up with check-in times, transfers need to meet you, and each stop needs the right amount of time.",
            "We bring those pieces together into one coherent plan, so you can see the whole trip and what it includes before you commit.",
          ],
          image: images.destAsia,
        }}
        helpHeading="What goes into your package"
        help={[
          { title: "Flights that fit", body: "Departure times and connections chosen to suit the rest of your plans, not just the lowest fare." },
          { title: "Where you'll stay", body: "Hotels and resorts matched to your style, location preferences and budget." },
          { title: "Getting around", body: "Airport transfers and travel between destinations, arranged so the trip flows." },
          { title: "Time well spent", body: "Suggestions for how long to spend in each place, and experiences worth adding if you want them." },
        ]}
        callBand={{
          title: "Let's plan your getaway",
          body: "Call a Karaflys travel advisor and tell us about the trip you have in mind.",
        }}
        faqs={faqs}
        form={{
          heading: "Vacation package request",
          intro: "Share your destination ideas and dates, and we'll get back to you with a plan.",
        }}
      />
    </>
  );
}
