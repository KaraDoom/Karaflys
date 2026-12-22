"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "kf_consent";
const OPEN_EVENT = "kf:open-consent";
type Choice = "granted" | "denied";

function applyConsent(choice: Choice) {
  window.dataLayer = window.dataLayer || [];
  // gtag-style call: consent commands must be pushed as an `arguments` object.
  // eslint-disable-next-line prefer-rest-params
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  }
  gtag("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
  window.dataLayer.push({ event: "consent_update", consent_choice: choice });
}

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(KEY);
    } catch {
      /* ignore */
    }
    if (stored === "granted" || stored === "denied") applyConsent(stored);
    else setVisible(true);

    const reopen = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  function choose(choice: Choice) {
    try {
      window.localStorage.setItem(KEY, choice);
    } catch {
      /* ignore */
    }
    applyConsent(choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      id="cookie-banner"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-xl rounded-2xl border border-teal-900/15 bg-white p-5 shadow-2xl sm:bottom-6"
    >
      <p className="text-sm leading-relaxed text-ink">
        We use cookies to understand how our site is used and to measure our advertising. You can accept or decline
        analytics and advertising cookies. See our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="btn-primary px-5 py-2.5" onClick={() => choose("granted")}>
          Accept
        </button>
        <button type="button" className="btn-outline px-5 py-2.5" onClick={() => choose("denied")}>
          Decline
        </button>
      </div>
    </div>
  );
}

export function ConsentSettingsLink() {
  return (
    <button
      type="button"
      className="hover:text-gold-300"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      Cookie settings
    </button>
  );
}
