/**
 * Sliding-window, in-memory rate limiter.
 *
 * On serverless platforms each instance has its own memory, so this is a
 * first line of defence. The Supabase store adds a durable per-client
 * check on top (see lib/server/contact-store.ts).
 */
export type RateLimiter = {
  allow(key: string): boolean;
};

export function createRateLimiter({
  limit,
  windowMs,
  now = () => Date.now(),
  maxKeys = 5000,
}: {
  limit: number;
  windowMs: number;
  now?: () => number;
  maxKeys?: number;
}): RateLimiter {
  const hits = new Map<string, number[]>();

  return {
    allow(key) {
      const t = now();
      const recent = (hits.get(key) ?? []).filter((ts) => t - ts < windowMs);

      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }

      recent.push(t);
      hits.set(key, recent);

      // Bound memory: evict the oldest key when the map grows too large.
      if (hits.size > maxKeys) {
        const oldest = hits.keys().next().value;
        if (oldest !== undefined) hits.delete(oldest);
      }
      return true;
    },
  };
}
