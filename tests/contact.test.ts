import { describe, expect, it, vi } from "vitest";
import { createRateLimiter } from "@/lib/contact/rate-limit";
import { MIN_FILL_MS, validateContact } from "@/lib/contact/schema";
import {
  DURABLE_LIMIT,
  isLikelyBot,
  processContact,
  type ContactContext,
  type ContactStore,
} from "@/lib/contact/service";

const NOW = 1_800_000_000_000;
const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "Hello! I would like to talk about a project.",
  company: "",
  startedAt: NOW - 10_000,
};

function makeStore(overrides: Partial<ContactStore> = {}): ContactStore & { saved: unknown[] } {
  const saved: unknown[] = [];
  return {
    saved,
    recentCount: vi.fn(async () => 0),
    save: vi.fn(async (m) => {
      saved.push(m);
    }),
    ...overrides,
  };
}

function ctx(overrides: Partial<ContactContext> = {}): ContactContext {
  return {
    clientKey: "a".repeat(64),
    userAgent: "vitest",
    rateLimiter: createRateLimiter({ limit: 100, windowMs: 60_000 }),
    store: makeStore(),
    now: () => NOW,
    ...overrides,
  };
}

describe("validateContact", () => {
  it("accepts and trims valid input", () => {
    const r = validateContact({ name: "  Ada  ", email: " ada@example.com ", message: "  ten chars!!  " });
    expect(r).toEqual({
      success: true,
      data: { name: "Ada", email: "ada@example.com", message: "ten chars!!" },
    });
  });

  it("reports one message per invalid field", () => {
    const r = validateContact({ name: "A", email: "nope", message: "short" });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(Object.keys(r.fieldErrors).sort()).toEqual(["email", "message", "name"]);
    }
  });

  it("rejects missing fields and wrong types", () => {
    const r = validateContact({ name: 42 });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(r.fieldErrors.name).toBeDefined();
      expect(r.fieldErrors.email).toBeDefined();
      expect(r.fieldErrors.message).toBeDefined();
    }
  });

  it("enforces maximum lengths", () => {
    const r = validateContact({ ...valid, message: "x".repeat(2001) });
    expect(r.success).toBe(false);
  });

  it("strips control characters", () => {
    const r = validateContact({ ...valid, name: "Ada\u0000\u0007 L" });
    expect(r.success && r.data.name).toBe("Ada L");
  });
});

describe("isLikelyBot", () => {
  it("flags a filled honeypot", () => {
    expect(isLikelyBot({ ...valid, company: "ACME" }, NOW)).toBe(true);
  });
  it("flags implausibly fast submissions", () => {
    expect(isLikelyBot({ ...valid, startedAt: NOW - (MIN_FILL_MS - 1) }, NOW)).toBe(true);
  });
  it("lets normal submissions through", () => {
    expect(isLikelyBot(valid, NOW)).toBe(false);
  });
});

describe("processContact", () => {
  it("stores a valid message and returns 201", async () => {
    const store = makeStore();
    const res = await processContact(valid, ctx({ store }));
    expect(res).toEqual({ status: 201, body: { ok: true } });
    expect(store.saved).toEqual([
      { name: "Ada Lovelace", email: "ada@example.com", message: valid.message },
    ]);
  });

  it("returns 400 with field errors for invalid input and stores nothing", async () => {
    const store = makeStore();
    const res = await processContact({ ...valid, email: "bad" }, ctx({ store }));
    expect(res.status).toBe(400);
    expect(res.body).toMatchObject({ ok: false, error: "validation", fieldErrors: { email: expect.any(String) } });
    expect(store.saved).toHaveLength(0);
  });

  it("silently drops bots without storing", async () => {
    const store = makeStore();
    const res = await processContact({ ...valid, company: "spam" }, ctx({ store }));
    expect(res.status).toBe(200);
    expect(store.saved).toHaveLength(0);
  });

  it("is honest when the backend is not configured (503)", async () => {
    const res = await processContact(valid, ctx({ store: null }));
    expect(res).toEqual({ status: 503, body: { ok: false, error: "not_configured" } });
  });

  it("applies the in-memory rate limit", async () => {
    const rateLimiter = createRateLimiter({ limit: 1, windowMs: 60_000, now: () => NOW });
    const c = ctx({ rateLimiter });
    expect((await processContact(valid, c)).status).toBe(201);
    expect((await processContact(valid, c)).status).toBe(429);
  });

  it("applies the durable (database) rate limit", async () => {
    const store = makeStore({ recentCount: vi.fn(async () => DURABLE_LIMIT.count) });
    const res = await processContact(valid, ctx({ store }));
    expect(res).toEqual({ status: 429, body: { ok: false, error: "rate_limited" } });
    expect(store.save).not.toHaveBeenCalled();
  });

  it("returns 500 when storage fails", async () => {
    const log = vi.fn();
    const store = makeStore({
      save: vi.fn(async () => {
        throw new Error("db down");
      }),
    });
    const res = await processContact(valid, ctx({ store, log }));
    expect(res).toEqual({ status: 500, body: { ok: false, error: "server_error" } });
    expect(log).toHaveBeenCalled();
  });

  it("still succeeds when only the notification fails", async () => {
    const log = vi.fn();
    const notifier = {
      notify: vi.fn(async () => {
        throw new Error("email down");
      }),
    };
    const res = await processContact(valid, ctx({ notifier, log }));
    expect(res.status).toBe(201);
    expect(notifier.notify).toHaveBeenCalledOnce();
    expect(log).toHaveBeenCalledWith("contact: notification failed", expect.any(Error));
  });
});

describe("createRateLimiter", () => {
  it("frees capacity once the window slides past", () => {
    let t = 0;
    const rl = createRateLimiter({ limit: 2, windowMs: 1000, now: () => t });
    expect(rl.allow("k")).toBe(true);
    expect(rl.allow("k")).toBe(true);
    expect(rl.allow("k")).toBe(false);
    expect(rl.allow("other")).toBe(true);
    t = 1001;
    expect(rl.allow("k")).toBe(true);
  });
});
