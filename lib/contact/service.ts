import {
  MIN_FILL_MS,
  validateContact,
  type ContactMessage,
  type ContactResponse,
} from "./schema";
import type { RateLimiter } from "./rate-limit";

/** Persists a message. Throws on failure. */
export type ContactStore = {
  /** Returns how many messages this client sent within the window. */
  recentCount(clientKey: string, windowMs: number): Promise<number>;
  save(message: ContactMessage, meta: { clientKey: string; userAgent: string }): Promise<void>;
};

/** Optional side channel (e.g. email). Failures never fail the request. */
export type ContactNotifier = {
  notify(message: ContactMessage): Promise<void>;
};

export type ContactContext = {
  clientKey: string;
  userAgent: string;
  rateLimiter: RateLimiter;
  /** `null` when the backend is not configured — the API says so honestly. */
  store: ContactStore | null;
  notifier?: ContactNotifier | null;
  now?: () => number;
  log?: (msg: string, err?: unknown) => void;
};

export type ContactResult = { status: number; body: ContactResponse };

/** Durable limit: max messages per client per window (checked in the DB). */
export const DURABLE_LIMIT = { count: 5, windowMs: 60 * 60 * 1000 };

/**
 * A request looks automated if the hidden honeypot field is filled in or
 * the form was submitted implausibly fast after rendering.
 */
export function isLikelyBot(raw: unknown, now: number): boolean {
  if (!raw || typeof raw !== "object") return false;
  const { company, startedAt } = raw as { company?: unknown; startedAt?: unknown };

  if (typeof company === "string" && company.trim() !== "") return true;
  if (typeof startedAt === "number" && Number.isFinite(startedAt)) {
    const elapsed = now - startedAt;
    if (elapsed >= 0 && elapsed < MIN_FILL_MS) return true;
  }
  return false;
}

export async function processContact(raw: unknown, ctx: ContactContext): Promise<ContactResult> {
  const now = ctx.now?.() ?? Date.now();
  const log = ctx.log ?? (() => {});

  // Bots get a generic success so they learn nothing — and nothing is stored.
  if (isLikelyBot(raw, now)) {
    return { status: 200, body: { ok: true } };
  }

  const validation = validateContact(raw);
  if (!validation.success) {
    return {
      status: 400,
      body: { ok: false, error: "validation", fieldErrors: validation.fieldErrors },
    };
  }

  if (!ctx.rateLimiter.allow(ctx.clientKey)) {
    return { status: 429, body: { ok: false, error: "rate_limited" } };
  }

  if (!ctx.store) {
    return { status: 503, body: { ok: false, error: "not_configured" } };
  }

  try {
    const recent = await ctx.store.recentCount(ctx.clientKey, DURABLE_LIMIT.windowMs);
    if (recent >= DURABLE_LIMIT.count) {
      return { status: 429, body: { ok: false, error: "rate_limited" } };
    }

    await ctx.store.save(validation.data, {
      clientKey: ctx.clientKey,
      userAgent: ctx.userAgent,
    });
  } catch (err) {
    log("contact: failed to store message", err);
    return { status: 500, body: { ok: false, error: "server_error" } };
  }

  if (ctx.notifier) {
    try {
      await ctx.notifier.notify(validation.data);
    } catch (err) {
      // The message is safely stored; a failed notification is logged only.
      log("contact: notification failed", err);
    }
  }

  return { status: 201, body: { ok: true } };
}
