import Link from "next/link";
import { nav, site } from "@/lib/site";
import { CallLink } from "./CallLink";
import { Logo } from "./Logo";
import { ConsentSettingsLink } from "./Consent";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-teal-950 pb-24 text-cream-100 sm:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-100/75">{site.description}</p>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream-100/85 hover:text-gold-300">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <CallLink location="footer" className="inline-flex items-center gap-2 text-cream-50 hover:text-gold-300" />
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="text-cream-100/85 hover:text-gold-300">
                {site.email}
              </a>
            </li>
            <li className="text-cream-100/60">Serving travelers across the United States</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-50/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-cream-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-5">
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
        </div>
      </div>
    </footer>
  );
}
