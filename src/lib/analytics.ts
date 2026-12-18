// Thin wrapper around the GTM dataLayer. GA4 and Google Ads tags listen for
// these events inside Google Tag Manager. See docs/CONVERSION-TRACKING.md.

type DataLayerEvent = Record<string, unknown> & { event: string };

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function pushEvent(payload: DataLayerEvent) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

/** A click on a tel: link. This is NOT a completed call. */
export function trackPhoneClick(location: string) {
  pushEvent({
    event: "phone_click",
    click_location: location,
    page_path: window.location.pathname,
  });
}

/** Fired only after the server confirms the enquiry was delivered or stored. */
export function trackLead(service: string) {
  pushEvent({
    event: "generate_lead",
    service_requested: service,
    page_path: window.location.pathname,
  });
}
