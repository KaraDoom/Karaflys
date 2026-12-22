import { FaqJsonLd, ServicePage } from "@/components/ServicePage";
import { bookingHelp, changeFaqs } from "@/lib/booking-help";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Flight Changes, Cancellations & Name Corrections",
  description:
    "Help changing or canceling a flight, correcting a name or switching to a same-day flight. Independent travel agency. Call +1 (855) 253-3640.",
  path: "/flight-changes",
});

export default function FlightChangesPage() {
  return (
    <>
      <FaqJsonLd faqs={changeFaqs} />
      <ServicePage
        slug="changes"
        service="other"
        hero={{
          eyebrow: "Changes and cancellations",
          title: "Plans changed? So can your flight.",
          lead: "New dates, a wrong name, a same-day switch or a trip you can't take. Talk to an agent about what your ticket allows.",
          image: images.sameDayHero,
        }}
        intro={{
          eyebrow: "How it works",
          title: "Know the cost before you say yes",
          body: [
            "Every ticket has its own rules. We look at yours, tell you what can be done, and give you the full cost first: the airline's fee, any fare difference and our service fee, if there is one.",
            "Karaflys is an independent travel agency, not an airline. You can also ask your airline or the site you booked with directly, and some changes there are free.",
          ],
          image: images.changesHero,
        }}
        helpHeading="What we can help with"
        help={bookingHelp}
        callBand={{
          title: "Flying soon? Call first.",
          body: "Options usually shrink as departure gets closer. Have your confirmation number ready.",
        }}
        faqs={changeFaqs}
        form={{
          heading: "Request help with a booking",
          intro: "For travel in the next few days, please call instead. Don't include card or passport numbers.",
        }}
      />
    </>
  );
}
