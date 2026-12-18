import { EnquiryForm } from "@/components/EnquiryForm";
import { EnquirySection } from "@/components/Sections";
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
      <section className="border-b border-teal-900/10 bg-cream-50">
        <div className="container-page py-16 sm:py-24">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[1.05] sm:text-6xl">Let&apos;s plan your next trip</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Call us for the quickest answer, or send your trip details below and a travel advisor will get back to you.
          </p>
        </div>
      </section>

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
