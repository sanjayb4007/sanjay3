import { NextResponse } from "next/server";
import { isFreeMail, waitlistSchema } from "@/lib/waitlist/schema";
import { allow } from "@/lib/waitlist/rateLimit";
import { getStore } from "@/lib/waitlist/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Only this site's own pages may post here; other sites and scripts may not. */
function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

const MAX_BODY_BYTES = 2048;

export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Expected a JSON body." }, { status: 415 });
  }

  // Read the body ourselves: the size header is optional, so a bot could
  // leave it off and stream a huge body.
  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Expected a JSON body." }, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const { email, role, source, company_website } = parsed.data;

  // Honeypot: answer as if it worked, but store nothing.
  if (company_website) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (!allow(clientIp(req))) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in a few minutes." },
      { status: 429 }
    );
  }

  if (process.env.WAITLIST_WORK_EMAIL_ONLY === "true" && isFreeMail(email)) {
    return NextResponse.json({ error: "Please use your work email." }, { status: 400 });
  }

  try {
    await getStore().add({ email, role, source, createdAt: new Date().toISOString() });
  } catch (err) {
    console.error("[waitlist] store failed:", err);
    return NextResponse.json({ error: "Something went wrong. Try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
