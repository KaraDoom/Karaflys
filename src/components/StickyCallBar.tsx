import Link from "next/link";
import { CallLink, PhoneIcon } from "./CallLink";
import { site } from "@/lib/site";

/** Fixed bottom bar on small screens: one tap to call, one tap to enquire. */
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-teal-900/15 bg-cream-50/95 p-3 shadow-[0_-8px_24px_rgba(10,38,34,0.12)] backdrop-blur sm:hidden">
      <div className="flex gap-2">
        <CallLink location="sticky_mobile" className="btn-primary flex-1 whitespace-nowrap px-3 py-3.5" ariaLabel={`Call Karaflys at ${site.phoneDisplay}`}>
          <PhoneIcon />
          <span>Call {site.phoneDisplay}</span>
        </CallLink>
        <Link href="/contact#enquiry" className="btn-outline shrink-0 px-5 py-3.5">
          Get a quote
        </Link>
      </div>
    </div>
  );
}
