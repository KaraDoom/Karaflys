import Link from "next/link";
import { Photo } from "@/components/Photo";
import { CallBand, FeatureList, PageHero } from "@/components/Sections";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Karaflys",
  description:
    "Karaflys is a travel agency helping US travelers plan and book cruises, international flights and vacation packages, with a real person to talk to.",
  path: "/about",
});

const values = [
  { title: "Listen first", body: "Every trip starts with what you want from it, not with what we want to sell." },
  { title: "Be clear", body: "What's included, what isn't and the conditions that apply — explained before you decide." },
  { title: "Sweat the details", body: "Connections, timings and transfers get the attention they deserve." },
  { title: "Stay reachable", body: "A phone number you can call with questions, before and after you book." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Karaflys"
        title="A travel agency built around conversation"
        lead="We help travelers across the United States plan cruises, international flights and vacations abroad — by talking it through."
        image={images.aboutHero}
        callLocation="hero_about"
        enquireHref="/contact#enquiry"
      />

      <section className="container-page grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <Photo image={images.destMediterranean} className="relative aspect-[4/5] rounded-3xl" sizes="(min-width: 1024px) 50vw, 100vw" />
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Travel planning, the personal way</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Karaflys focuses on three things: cruises, international flights and international vacation packages. Keeping
            our focus narrow means we can give each request proper attention. We also help travelers change, cancel or correct
            flights they&apos;ve already booked.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Online booking works well for simple trips. For a cruise, a long-haul journey or a vacation with several
            moving parts, many travelers would rather talk to someone who can explain the options. That&apos;s what we
            do.
          </p>
          <Link href="/contact" className="btn-primary mt-8">
            Get in touch
          </Link>
        </div>
      </section>

      <section className="bg-cream-100 py-20 lg:py-28">
        <div className="container-page">
          <p className="eyebrow">How we work</p>
          <h2 className="mt-4 mb-14 max-w-2xl text-4xl leading-tight sm:text-5xl">What you can expect from us</h2>
          <FeatureList items={values} />
        </div>
      </section>

      <CallBand location="band_about" title="Have a trip in mind?" body="Call us and tell us about it. We'd be glad to help." />
    </>
  );
}
