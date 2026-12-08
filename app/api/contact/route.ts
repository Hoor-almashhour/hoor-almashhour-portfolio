import { createRateLimiter } from "@/lib/contact/rate-limit";
import { processContact } from "@/lib/contact/service";
import type { ContactResponse } from "@/lib/contact/schema";
import { getContactNotifier, getContactStore, hashClient } from "@/lib/server/contact-store";

/** Per-instance burst limit: 3 submissions per client per 10 minutes. */
const limiter = createRateLimiter({ limit: 3, windowMs: 10 * 60 * 1000 });

/** Requests larger than this are rejected before parsing. */
const MAX_BODY_BYTES = 10_000;

function json(body: ContactResponse, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

/** Reject cross-site form posts: the Origin must match the Host. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return json({ ok: false, error: "forbidden" }, 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, error: "bad_request" }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: "bad_request" }, 413);
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return json({ ok: false, error: "bad_request" }, 413);
    }
    raw = JSON.parse(text);
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  const result = await processContact(raw, {
    clientKey: await hashClient(clientIp(request)),
    userAgent: request.headers.get("user-agent") ?? "",
    rateLimiter: limiter,
    store: getContactStore(),
    notifier: getContactNotifier(),
    log: (msg, err) => console.error(msg, err),
  });

  return json(result.body, result.status);
}
