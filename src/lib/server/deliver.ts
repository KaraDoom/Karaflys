import "server-only";
import type { Enquiry } from "../enquiry";
import { services } from "../site";

// Server-only delivery: email via Resend's REST API and optional storage in
// Supabase via its REST API. No SDKs, so no extra dependencies.

export type DeliveryResult = { emailed: boolean; stored: boolean; configured: boolean };

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function serviceLabel(v: string) {
  return services.find((s) => s.value === v)?.label ?? v;
}

function rows(e: Enquiry): [string, string][] {
  const attr = Object.entries(e.attribution).map(([k, v]) => [k, v] as [string, string]);
  return [
    ["Name", e.fullName],
    ["Phone", e.phone],
    ["Email", e.email],
    ["Service", serviceLabel(e.service)],
    ["Destination", e.destination],
    ["Travel dates", e.travelDates],
    ["Travelers", e.travelers || "Not given"],
    ["Notes", e.notes || "None"],
    ["Submitted from", e.pagePath || "Unknown"],
    ["Landing page", e.landingPage || "Unknown"],
    ["Referrer", e.referrer || "None / direct"],
    ...attr,
    ["Submitted at (UTC)", e.submittedAt],
  ];
}

async function sendEmail(e: Enquiry): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL || "bookings@karaflys.com";
  if (!key || !from) return false;

  const table = rows(e)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#5b6b66;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 12px;color:#0f2a26">${esc(v).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: e.email,
      subject: `New enquiry: ${serviceLabel(e.service)} — ${e.destination} (${e.fullName})`,
      html: `<div style="font-family:Arial,sans-serif"><h2 style="color:#0f3d37">New website enquiry</h2><table style="border-collapse:collapse;font-size:14px">${table}</table><p style="color:#5b6b66;font-size:12px">Reply to this email to respond to the customer directly.</p></div>`,
      text: rows(e)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n"),
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    console.error("[enquiry] Resend error", res.status, await res.text().catch(() => ""));
    return false;
  }
  return true;
}

async function storeEnquiry(e: Enquiry): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;

  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/enquiries`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      full_name: e.fullName,
      phone: e.phone,
      email: e.email,
      service: e.service,
      destination: e.destination,
      travel_dates: e.travelDates,
      travelers: e.travelers ? Number(e.travelers) : null,
      notes: e.notes || null,
      page_path: e.pagePath || null,
      landing_page: e.landingPage || null,
      referrer: e.referrer || null,
      utm_source: e.attribution.utm_source ?? null,
      utm_medium: e.attribution.utm_medium ?? null,
      utm_campaign: e.attribution.utm_campaign ?? null,
      utm_term: e.attribution.utm_term ?? null,
      utm_content: e.attribution.utm_content ?? null,
      gclid: e.attribution.gclid ?? null,
      gbraid: e.attribution.gbraid ?? null,
      wbraid: e.attribution.wbraid ?? null,
      fbclid: e.attribution.fbclid ?? null,
      submitted_at: e.submittedAt,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    console.error("[enquiry] Supabase error", res.status, await res.text().catch(() => ""));
    return false;
  }
  return true;
}

export async function deliverEnquiry(e: Enquiry): Promise<DeliveryResult> {
  const configured =
    Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM_EMAIL) ||
    Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

  const [emailed, stored] = await Promise.all([
    sendEmail(e).catch((err) => {
      console.error("[enquiry] email failed", err);
      return false;
    }),
    storeEnquiry(e).catch((err) => {
      console.error("[enquiry] storage failed", err);
      return false;
    }),
  ]);

  return { emailed, stored, configured };
}
