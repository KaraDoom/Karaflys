import { NextResponse, type NextRequest } from "next/server";
import { validateEnquiry } from "@/lib/enquiry";
import { deliverEnquiry } from "@/lib/server/deliver";
import { rateLimit } from "@/lib/server/rate-limit";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FILL_MS = 3000;

function clientIp(req: NextRequest) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  // Reject cross-site posts.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 403 });
  }

  if (!rateLimit(clientIp(req))) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many enquiries from this connection. Please wait a few minutes or call us at ${site.phoneDisplay}.`,
      },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Spam checks: hidden honeypot field and a minimum time to fill the form.
  // Bots get a generic success-shaped response but nothing is sent.
  const startedAt = Number(body.startedAt);
  const tooFast = !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS;
  if ((typeof body.website === "string" && body.website.length > 0) || tooFast) {
    return NextResponse.json({ ok: false, message: "Please try again." }, { status: 400 });
  }

  const result = validateEnquiry(body);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", errors: result.errors },
      { status: 422 },
    );
  }

  const delivery = await deliverEnquiry(result.data);

  if (!delivery.emailed && !delivery.stored) {
    // Never tell the customer it went through when it didn't.
    return NextResponse.json(
      {
        ok: false,
        message: `Sorry, we couldn't send your enquiry just now. Please call us at ${site.phoneDisplay} or email ${site.email}.`,
      },
      { status: delivery.configured ? 502 : 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
