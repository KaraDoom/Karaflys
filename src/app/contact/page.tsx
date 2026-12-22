import { EnquiryForm } from "@/components/EnquiryForm";
import { EnquirySection, PageHero } from "@/components/Sections";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Karaflys",
  description: `Contact Karaflys to plan a cruise, international flight or vacation package. Call ${site.phoneDisplay} or send an enquiry online.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's plan your next trip"
        lead="Call us for the quickest answer, or send your trip details below and a travel advisor will get back to you."
        image={images.contactHero}
        callLocation="hero_contact"
      />

      <EnquirySection
        aside={
          <>
            <p className="eyebrow">Reach us</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Call or email</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              We help travelers across the United States. Have your destination and approximate dates ready and
              we&apos;ll take it from there.
            </p>
          </>
        }
      >
        <EnquiryForm formId="contact" heading="Send an enquiry" intro="All fields marked * are required." />
      </EnquirySection>
    </>
  );
}
