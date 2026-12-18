// Server-side validation for enquiries. Shared types are safe to import on
// the client; nothing here reads secrets.

import { ATTRIBUTION_KEYS, type AttributionKey } from "./attribution";
import { services, type ServiceValue } from "./site";

export type Enquiry = {
  fullName: string;
  phone: string;
  email: string;
  service: ServiceValue;
  destination: string;
  travelDates: string;
  travelers: string;
  notes: string;
  pagePath: string;
  landingPage: string;
  referrer: string;
  attribution: Partial<Record<AttributionKey, string>>;
  submittedAt: string;
};

export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Card-number-like digit runs (13-19 digits, allowing spaces/dashes).
const CARD_RE = /\b(?:\d[ -]?){13,19}\b/;
// Passport mentions with a number next to them.
const PASSPORT_RE = /passport\s*(?:no\.?|number|#)?\s*[:#]?\s*[A-Z0-9]{6,9}\b/i;

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export function validateEnquiry(
  input: unknown,
): { ok: true; data: Enquiry } | { ok: false; errors: FieldErrors } {
  const body = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const errors: FieldErrors = {};

  const fullName = str(body.fullName, 120);
  const phone = str(body.phone, 40);
  const email = str(body.email, 200).toLowerCase();
  const serviceRaw = str(body.service, 40);
  const destination = str(body.destination, 200);
  const travelDates = str(body.travelDates, 120);
  const travelers = str(body.travelers, 10);
  const notes = str(body.notes, 2000);

  if (fullName.length < 2) errors.fullName = "Please enter your full name.";

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15 || !/^[+()\d\s.-]+$/.test(phone)) {
    errors.phone = "Please enter a valid phone number, including area code.";
  }

  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";

  const service = services.find((s) => s.value === serviceRaw)?.value;
  if (!service) errors.service = "Please choose the service you need.";

  if (destination.length < 2) errors.destination = "Please tell us where you'd like to go.";
  if (travelDates.length < 2) errors.travelDates = "Please give approximate travel dates.";

  if (travelers) {
    const n = Number(travelers);
    if (!Number.isInteger(n) || n < 1 || n > 99) {
      errors.travelers = "Please enter a number of travelers between 1 and 99.";
    }
  }

  const freeText = [notes, destination, travelDates].join(" ");
  if (CARD_RE.test(freeText)) {
    errors.notes = "Please don't include card numbers. We'll never ask for payment details in this form.";
  } else if (PASSPORT_RE.test(freeText)) {
    errors.notes = "Please don't include passport numbers in this form.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const rawAttr =
    body.attribution && typeof body.attribution === "object"
      ? (body.attribution as Record<string, unknown>)
      : {};
  const attribution: Partial<Record<AttributionKey, string>> = {};
  for (const key of ATTRIBUTION_KEYS) {
    const v = str(rawAttr[key], 200);
    if (v) attribution[key] = v;
  }

  return {
    ok: true,
    data: {
      fullName,
      phone,
      email,
      service: service as ServiceValue,
      destination,
      travelDates,
      travelers,
      notes,
      pagePath: str(body.pagePath, 300),
      landingPage: str(rawAttr.landing_page, 500),
      referrer: str(rawAttr.referrer, 500),
      attribution,
      submittedAt: new Date().toISOString(),
    },
  };
}
