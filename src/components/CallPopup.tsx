"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { CallLink, PhoneIcon } from "./CallLink";

const SEEN_KEY = "kf_call_popup";
const DELAY_MS = 12_000;

function seen() {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

/** Small corner card inviting a call. Shows once per visit, after 12 seconds,
 *  never over the cookie banner or while someone is filling in a form, and
 *  never blocks the page. It isn't used on /lp/ ad pages, because Google Ads
 *  can reject landing pages whose pop-ups get in the way of the content. */
export function CallPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (seen()) return;
    const start = Date.now();
    const timer = window.setInterval(() => {
      if (Date.now() - start < DELAY_MS) return;
      if (document.getElementById("cookie-banner")) return;
      if (document.activeElement?.closest("form")) return;
      window.clearInterval(timer);
      try {
        window.sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* storage unavailable: it may show again on the next full page load */
      }
      setOpen(true);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  const changes = pathname === "/flight-changes";

  return (
    <aside
      aria-label="Call an agent"
      className="fixed inset-x-3 bottom-24 z-40 rounded-2xl bg-teal-900 p-5 text-cream-50 shadow-2xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-88"
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close"
        className="absolute right-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-2xl leading-none text-cream-100 hover:bg-cream-50/10"
      >
        <span aria-hidden="true">×</span>
      </button>
      <p className="pr-10 font-serif text-2xl leading-tight">
        {changes ? "Stuck with the wrong flight?" : "Skip the 20 open tabs."}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-cream-100/85">
        {changes
          ? "Tell an agent what changed. We'll go through your options and any fees before you decide."
          : "Tell an agent where you want to go and ask what deals are available for your dates."}
      </p>
      <CallLink location="popup" className="btn-gold mt-4 w-full whitespace-nowrap px-4 py-3.5 text-base">
        <PhoneIcon className="h-5 w-5" />
        <span>Call {site.phoneDisplay}</span>
      </CallLink>
    </aside>
  );
}
