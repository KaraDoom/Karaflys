import type { ReactNode } from "react";
import type { ImageSlot } from "@/lib/images";
import type { ServiceValue } from "@/lib/site";
import { EnquiryForm } from "./EnquiryForm";
import { Photo } from "./Photo";
import { CallBand, EnquirySection, FaqList, FeatureList, PageHero, SectionHeading } from "./Sections";

export type ServicePageProps = {
  slug: string;
  service: ServiceValue;
  hero: { eyebrow: string; title: ReactNode; lead: string; image: ImageSlot };
  intro: { eyebrow: string; title: string; body: string[]; image: ImageSlot };
  helpHeading: string;
  help: { title: string; body: string }[];
  callBand: { title: string; body: string };
  faqs: { q: string; a: string }[];
  form: { heading: string; intro: string };
};

export function ServicePage(p: ServicePageProps) {
  return (
    <>
      <PageHero {...p.hero} callLocation={`hero_${p.slug}`} />

      <section className="container-page grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="eyebrow">{p.intro.eyebrow}</p>
          <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">{p.intro.title}</h2>
          {p.intro.body.map((para) => (
            <p key={para.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-muted">
              {para}
            </p>
          ))}
        </div>
        <Photo image={p.intro.image} tone="gold" className="relative aspect-[5/4] rounded-3xl" sizes="(min-width: 1024px) 50vw, 100vw" />
      </section>

      <section className="bg-cream-100 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="How we help" title={p.helpHeading} />
          <div className="mt-14">
            <FeatureList items={p.help} />
          </div>
        </div>
      </section>

      <CallBand location={`service_${p.slug}`} {...p.callBand} />

      <section className="container-page py-20 lg:py-28">
        <SectionHeading eyebrow="Questions" title="Good to know" />
        <div className="mt-10">
          <FaqList faqs={p.faqs} />
        </div>
      </section>

      <EnquirySection>
        <EnquiryForm formId={p.slug} defaultService={p.service} heading={p.form.heading} intro={p.form.intro} />
      </EnquirySection>
    </>
  );
}

/** FAQPage structured data built from the same visible FAQ content. */
export function FaqJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
