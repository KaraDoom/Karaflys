import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "Terms that apply to using the Karaflys website and our travel booking services.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" updated="December 21, 2026">
      <p>
        These terms apply to your use of this website and to travel arrangements made through {site.name}. Please read
        them alongside the terms of the travel suppliers involved in your booking.
      </p>

      <h2>Our role</h2>
      <p>
        {site.name} is an independent travel agency. We arrange travel services — such as cruises, flights,
        accommodation and transfers — that are provided by third-party suppliers. We are not an airline, cruise line
        or hotel, and we are not affiliated with or acting on behalf of any supplier unless we tell you so in writing.
      </p>

      <h2>Information on this website</h2>
      <p>
        Content on this website is general information about the kinds of travel we can help with. It is not an offer
        of any specific trip, fare or price. Availability, prices and conditions are confirmed only when we provide
        you with a written quotation or booking confirmation.
      </p>

      <h2>Bookings, payments and cancellations</h2>
      <p>
        Each booking is subject to the supplier&apos;s own terms, including deposit, payment, change and cancellation
        rules, and any fees we charge. We will tell you the applicable conditions before you confirm a booking. Please
        review your confirmation carefully and tell us promptly about any errors.
      </p>

      <h2>Help with existing tickets</h2>
      <p>
        We can help with changes, cancellations and name corrections, including on some tickets bought elsewhere.
        Whether a change, refund or credit is possible is decided by the airline and the rules of your ticket, and we
        cannot guarantee it. Airline fees and fare differences may apply. If we charge a service fee, we will tell you
        the amount before you agree. You can also contact your airline or original seller directly.
      </p>

      <h2>Travel documents and requirements</h2>
      <p>
        You are responsible for holding a valid passport, any required visas, and meeting the entry, health and
        vaccination requirements of every country on your itinerary. Requirements change; check official government
        sources before you travel.
      </p>

      <h2>Travel insurance</h2>
      <p>
        We strongly recommend comprehensive travel insurance covering cancellation, medical expenses and travel
        disruption.
      </p>

      <h2>Liability</h2>
      <p>
        We take care in arranging your travel, but we are not responsible for the acts, omissions, delays or failures
        of independent suppliers, or for events outside our reasonable control. Nothing in these terms limits any
        rights you have under applicable law that cannot be limited.
      </p>

      <h2>Website use</h2>
      <p>
        Please use this website lawfully and do not attempt to disrupt it or submit false information. Content on this
        site belongs to {site.name} or its licensors.
      </p>

      <h2>Changes to these terms</h2>
      <p>We may update these terms from time to time. The version on this page applies from the date shown above.</p>

      <h2>Contact</h2>
      <p>
        Questions: email{" "}
        <a href={`mailto:${site.email}`} className="underline">
          {site.email}
        </a>{" "}
        or call {site.phoneDisplay}.
      </p>
    </LegalPage>
  );
}
