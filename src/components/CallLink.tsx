"use client";

import type { ReactNode } from "react";
import { trackPhoneClick } from "@/lib/analytics";
import { site } from "@/lib/site";

type Props = {
  /** Where on the site the link sits, e.g. "header", "hero", "sticky_mobile", "service_cruises". */
  location: string;
  className?: string;
  children?: ReactNode;
  ariaLabel?: string;
};

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
      />
    </svg>
  );
}

export function CallLink({ location, className, children, ariaLabel }: Props) {
  return (
    <a
      href={site.phoneHref}
      className={className}
      aria-label={ariaLabel ?? `Call Karaflys at ${site.phoneDisplay}`}
      data-call-location={location}
      onClick={() => trackPhoneClick(location)}
    >
      {children ?? (
        <>
          <PhoneIcon />
          <span>{site.phoneDisplay}</span>
        </>
      )}
    </a>
  );
}
