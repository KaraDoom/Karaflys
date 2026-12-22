import Link from "next/link";
import type { Landing } from "@/lib/landing";
import { site } from "@/lib/site";
import { CallLink, PhoneIcon } from "./CallLink";
import { ConsentSettingsLink } from "./Consent";
import { Logo } from "./Logo";
import { Photo } from "./Photo";
import { FaqList } from "./Sections";

function BigCall({ location }: { location: string }) {
  return (
    <CallLink location={location} className="btn-gold w-full px-7 py-5 text-lg sm:w-auto sm:text-xl">
      <PhoneIcon className="h-6 w-6 shrink-0" />
      <span className="whitespace-nowrap">Call {site.phoneDisplay}</span>
    </CallLink>
  );
}

/** Single-purpose ad landing page: every main action is a phone call. */
export function LandingPage({ landing: l }: { landing: Landing }) {
  const loc = `lp_${l.slug.replace(/-/g, "_")}`;
  return (
    <>
      <header className="border-b border-teal-900/10 bg-cream-50">
        <div className="container-page flex items-center justify-between gap-4 py-3">
          <Logo />
          <CallLink
            location={`${loc}_header`}
            className="hidden items-center gap-2 font-serif text-2xl font-semibold text-teal-900 hover:text-gold-700 sm:inline-flex"
          />
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-teal-950 text-cream-50">
        <Photo image={l.hero} priority className="absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-teal-950/90 via-teal-950/75 to-teal-950/65 sm:via-teal-950/70 sm:to-teal-950/25" aria-hidden="true" />
        <div className="container-page py-14 sm:py-24 lg:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">{l.eyebrow}</p>
          <h1 className="mt-4 max-w-2xl text-4xl leading-[1.08] text-cream-50 sm:text-6xl">{l.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream-100/90">{l.lead}</p>
          <div className="mt-8">
            <BigCall location={`${loc}_hero`} />
          </div>
          <p className="mt-4 text-sm text-cream-100/85">Toll-free in the US. Independent travel agency.</p>
        </div>
      </section>

      <section className="container-page grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr] lg:py-20">
        <div>
          <h2 className="text-4xl leading-tight">{l.helpTitle}</h2>
          <ul className="mt-8 grid gap-7 sm:grid-cols-3">
            {l.help.map((h) => (
              <li key={h.title} className="border-t-2 border-gold-500 pt-4">
                <h3 className="text-2xl">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{h.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-cream-100 p-7">
          <h2 className="text-2xl">Handy to have before you call</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink">
            {l.ready.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">Not sure yet? Call anyway and we&apos;ll work it out together.</p>
        </div>
      </section>

      {l.notice && (
        <section className="bg-cream-100 py-14 lg:py-20">
          <div className="container-page max-w-4xl">
            <h2 className="text-4xl leading-tight">{l.notice.title}</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-lg leading-relaxed text-ink">
              {l.notice.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {l.gallery && (
        <section className="bg-cream-100 py-14 lg:py-20">
          <div className="container-page">
            <h2 className="text-4xl leading-tight">{l.galleryTitle}</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-3">
              {l.gallery.map((g) => (
                <li key={g.label}>
                  <Photo image={g} className="relative aspect-[4/3] rounded-2xl" sizes="(min-width: 640px) 33vw, 100vw" />
                  <h3 className="mt-3 text-2xl">{g.label}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="container-page py-14 lg:py-20">
        <h2 className="mb-6 text-4xl leading-tight">Common questions</h2>
        <FaqList faqs={l.faqs} />
      </section>

      <section className="bg-teal-900 py-14 text-center">
        <div className="container-page">
          <h2 className="mb-7 text-4xl text-cream-50">{l.closing}</h2>
          <BigCall location={`${loc}_closing`} />
        </div>
      </section>

      <footer className="bg-teal-950 pb-28 pt-10 text-sm text-cream-100/80 sm:pb-10">
        <div className="container-page space-y-4">
          <p className="max-w-3xl leading-relaxed">
            {site.name} is an independent travel agency. We are not an airline, cruise line or hotel, and we are not
            acting on behalf of any of them. Prices and availability are set by travel suppliers and can change until
            booked.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-gold-300">
                {site.email}
              </a>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-gold-300">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="hover:text-gold-300">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <ConsentSettingsLink />
            </li>
          </ul>
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-teal-900/15 bg-cream-50 p-3 sm:hidden">
        <CallLink location={`${loc}_sticky`} className="btn-primary w-full py-4 text-lg">
          <PhoneIcon className="h-5 w-5" />
          <span>Call {site.phoneDisplay}</span>
        </CallLink>
      </div>
    </>
  );
}
