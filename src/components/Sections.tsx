import Link from "next/link";
import type { ReactNode } from "react";
import type { ImageSlot } from "@/lib/images";
import { site } from "@/lib/site";
import { CallLink, PhoneIcon } from "./CallLink";
import { Photo } from "./Photo";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  callLocation,
  enquireHref = "#enquiry",
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  image: ImageSlot;
  callLocation: string;
  enquireHref?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-teal-950 text-cream-50">
      <Photo image={image} priority className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-teal-950/90 via-teal-950/75 to-teal-950/65 sm:via-teal-950/65 sm:to-teal-950/20" aria-hidden="true" />
      <div className="container-page py-16 sm:py-28 lg:py-36">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] text-cream-50 sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-100/85">{lead}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CallLink location={callLocation} className="btn-gold px-7 py-4 text-base">
            <PhoneIcon className="h-5 w-5" />
            <span>Call {site.phoneDisplay}</span>
          </CallLink>
          <Link href={enquireHref} className="btn-outline-light px-7 py-4 text-base">
            Request a quote
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  center = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="border-t border-gold-500/50 pt-6">
          <span className="font-serif text-5xl text-gold-500">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-4 text-2xl">{s.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function FeatureList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {items.map((f) => (
        <li key={f.title} className="flex gap-4">
          <span className="mt-2 h-px w-8 shrink-0 bg-gold-500" aria-hidden="true" />
          <div>
            <h3 className="text-2xl">{f.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CallBand({ location, title, body }: { location: string; title: string; body: string }) {
  return (
    <section className="bg-teal-900 text-cream-50">
      <div className="container-page flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-4xl text-cream-50 sm:text-5xl">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-cream-100/80">{body}</p>
        </div>
        <CallLink location={location} className="btn-gold shrink-0 px-8 py-4 text-base">
          <PhoneIcon className="h-5 w-5" />
          <span>Call {site.phoneDisplay}</span>
        </CallLink>
      </div>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-teal-900/10 border-y border-teal-900/10">
      {faqs.map((f) => (
        <details key={f.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-serif text-2xl text-teal-950">
            {f.q}
            <span className="mt-1 text-gold-700 transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function EnquirySection({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <section id="enquiry" className="scroll-mt-24 bg-cream-100">
      <div className="container-page grid gap-14 py-20 lg:grid-cols-[1fr_1.4fr] lg:py-28">
        <div>
          {aside ?? (
            <>
              <p className="eyebrow">Talk to us</p>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Prefer to speak to someone?</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Calling is the quickest way to get started. Tell us where you&apos;d like to go and when, and we&apos;ll
                talk you through the options.
              </p>
            </>
          )}
          <ContactDetails location="enquiry_aside" />
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-[0_20px_60px_-30px_rgba(10,38,34,0.35)] sm:p-10">{children}</div>
      </div>
    </section>
  );
}

export function ContactDetails({ location }: { location: string }) {
  return (
    <dl className="mt-10 space-y-6">
      <div>
        <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Phone</dt>
        <dd className="mt-1">
          <CallLink
            location={location}
            className="inline-flex items-center gap-2 font-serif text-3xl font-semibold text-teal-900 hover:text-gold-700"
          />
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Email</dt>
        <dd className="mt-1">
          <a href={`mailto:${site.email}`} className="text-lg text-teal-900 underline-offset-4 hover:underline">
            {site.email}
          </a>
        </dd>
      </div>
    </dl>
  );
}
