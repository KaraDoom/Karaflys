import Link from "next/link";
import { CallLink, PhoneIcon } from "@/components/CallLink";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Photo } from "@/components/Photo";
import { CallBand, EnquirySection, FeatureList, PageHero, SectionHeading, Steps } from "@/components/Sections";
import { bookingHelp } from "@/lib/booking-help";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Karaflys | Cruises, International Flights & Vacation Packages",
  description:
    "Plan your next trip with Karaflys. We help US travelers book cruises, international flights and international vacation packages. Call +1 (855) 253-3640.",
  path: "/",
});

const serviceCards = [
  {
    href: "/cruises",
    title: "Cruises",
    body: "Ocean and river voyages matched to the way you like to travel, from the ship and itinerary to the cabin.",
    image: images.cruisesHero,
  },
  {
    href: "/international-flights",
    title: "International Flights",
    body: "Help finding sensible routes, connections and fares for trips abroad, including multi-city journeys.",
    image: images.flightsHero,
  },
  {
    href: "/vacation-packages",
    title: "Vacation Packages",
    body: "Flights, stays and the pieces in between, put together into one trip around your dates and budget.",
    image: images.packagesHero,
  },
];

const destinations = [
  { image: images.destCaribbean, href: "/cruises", note: "Island-hopping cruises and beach escapes" },
  { image: images.destMediterranean, href: "/cruises", note: "Coastal voyages, historic ports and islands" },
  { image: images.destAlaska, href: "/cruises", note: "Glaciers, wildlife and scenic cruising" },
  { image: images.destEurope, href: "/vacation-packages", note: "City breaks, rail journeys and river cruises" },
  { image: images.destAsia, href: "/international-flights", note: "Long-haul trips with well-planned connections" },
  { image: images.destMexico, href: "/vacation-packages", note: "Easy-to-reach beaches and resort stays" },
];

const reasons = [
  {
    title: "One conversation, one plan",
    body: "Tell us what you have in mind once. We look at the options and come back with choices that fit, rather than leaving you to compare dozens of tabs.",
  },
  {
    title: "Options explained plainly",
    body: "We set out what's included, the trade-offs between choices and the booking conditions before you commit to anything.",
  },
  {
    title: "Help with the details",
    body: "Connections, cabin types, transfers and timing are where trips go wrong. We take the time to get them right with you.",
  },
  {
    title: "A phone number that's answered",
    body: "Questions before or after you book? Call us and talk it through, rather than waiting on a chatbot.",
  },
];

const steps = [
  { title: "Tell us your plans", body: "Call or send a request with your destination, dates, who's traveling and anything that matters to you." },
  { title: "Review your options", body: "We research suitable choices and walk you through them, including what each one includes." },
  { title: "Book with confidence", body: "Once you've chosen, we handle the booking and confirm the details with you in writing." },
  { title: "Travel well", body: "Keep our number handy. If something changes before you go, we're a call away." },
];

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="Karaflys Travel"
        title={
          <>
            Cruises, flights and journeys abroad, <em className="font-medium text-gold-300">thoughtfully arranged.</em>
          </>
        }
        lead="Talk to a Karaflys travel advisor about your next cruise, international flight or vacation package. One call to start planning."
        image={images.homeHero}
        callLocation="hero_home"
      />

      <section className="container-page py-20 lg:py-28" aria-labelledby="services-heading">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">What we do</p>
            <h2 id="services-heading" className="mt-4 text-4xl leading-tight sm:text-5xl">
              Three ways we can help you travel
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Whether it&apos;s a week at sea or a long-haul trip with several stops, start with a conversation.
          </p>
        </div>

        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {serviceCards.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="group block">
                <Photo
                  image={s.image}
                  className="relative aspect-[4/5] rounded-2xl transition-transform duration-500 group-hover:-translate-y-1"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <h3 className="mt-6 text-3xl group-hover:text-gold-700">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-900">
                  Explore {s.title.toLowerCase()} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-teal-900 py-20 text-cream-50 lg:py-28" aria-labelledby="changes-heading">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">Already booked?</p>
          <h2 id="changes-heading" className="mt-4 max-w-2xl text-4xl leading-tight text-cream-50 sm:text-5xl">
            Plans changed? <em className="font-medium text-gold-300">So can your flight.</em>
          </h2>
          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {bookingHelp.map((h) => (
              <li key={h.title} className="border-t border-gold-500/60 pt-5">
                <h3 className="text-2xl text-cream-50">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-cream-100/85">{h.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <CallLink location="home_changes" className="btn-gold px-7 py-4 text-base">
              <PhoneIcon className="h-5 w-5" />
              <span>Call an agent</span>
            </CallLink>
            <Link href="/flight-changes" className="btn-outline-light px-7 py-4 text-base">
              See how changes work
            </Link>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-cream-100/80">
            We&apos;re an independent travel agency, not an airline. Airline fees and fare differences may apply, and we
            tell you the full cost before you agree.
          </p>
        </div>
      </section>

      <section className="bg-cream-100 py-20 lg:py-28" aria-labelledby="destinations-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow="Where to next"
            title="Featured destinations"
            lead="A few of the places travelers ask us about. If your destination isn't here, ask anyway."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d) => (
              <li key={d.image.label}>
                <Link href={d.href} className="group relative block overflow-hidden rounded-2xl">
                  <Photo
                    image={d.image}
                    className="relative aspect-[4/3] transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-teal-950/90 to-transparent p-6 pt-16">
                    <h3 className="text-3xl text-cream-50">{d.image.label}</h3>
                    <p className="mt-1 text-sm text-cream-100/85">{d.note}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page grid gap-14 py-20 lg:grid-cols-[1fr_1.5fr] lg:py-28" aria-labelledby="why-heading">
        <div>
          <p className="eyebrow">Why Karaflys</p>
          <h2 id="why-heading" className="mt-4 text-4xl leading-tight sm:text-5xl">
            Travel planning with a person on the other end
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Booking a big trip online can mean hours of comparing. We do that work with you and keep you informed at
            every step.
          </p>
        </div>
        <FeatureList items={reasons} />
      </section>

      <section className="border-t border-teal-900/10 py-20 lg:py-28" aria-labelledby="how-heading">
        <div className="container-page">
          <SectionHeading eyebrow="How it works" title="From first call to departure" center />
          <Steps steps={steps} />
        </div>
      </section>

      <CallBand
        location="band_home"
        title="Ready to start planning?"
        body="Call now and tell us where you'd like to go. We'll take it from there."
      />

      <EnquirySection>
        <EnquiryForm
          formId="home"
          heading="Send us your trip details"
          intro="Share a few details and a Karaflys travel advisor will get back to you."
        />
      </EnquirySection>
    </>
  );
}
