// First-touch attribution capture. Stored in localStorage for 90 days so a
// visitor who returns later to enquire is still attributed to the ad or
// campaign that first brought them in.

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];

export type Attribution = Partial<Record<AttributionKey, string>> & {
  landing_page?: string;
  referrer?: string;
  captured_at?: string;
};

const STORAGE_KEY = "kf_attribution";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

function read(): Attribution | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Attribution;
    if (parsed.captured_at && Date.now() - Date.parse(parsed.captured_at) > MAX_AGE_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function write(value: Attribution) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode etc.) — ignore */
  }
}

/** Call once per page load. New campaign parameters replace older ones. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const fresh: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const v = params.get(key);
    if (v) fresh[key] = v.slice(0, 200);
  }
  const existing = read();
  const hasCampaign = Object.keys(fresh).length > 0;

  if (!existing || hasCampaign) {
    write({
      ...fresh,
      landing_page: (window.location.pathname + window.location.search).slice(0, 500),
      referrer: document.referrer ? document.referrer.slice(0, 500) : undefined,
      captured_at: new Date().toISOString(),
    });
  }
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  return read() || {};
}
