import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { ContactNotifier, ContactStore } from "@/lib/contact/service";

/**
 * Server-only adapters for the contact endpoint.
 * Credentials come from environment variables and never reach the browser.
 */

const TABLE = "contact_messages";

let cachedClient: SupabaseClient | null | undefined;

function getSupabase(): SupabaseClient | null {
  if (cachedClient !== undefined) return cachedClient;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

  cachedClient =
    url && key
      ? createClient(url, key, {
          auth: { persistSession: false, autoRefreshToken: false },
        })
      : null;
  return cachedClient;
}

export function getContactStore(): ContactStore | null {
  const supabase = getSupabase();
  if (!supabase) return null;

  return {
    async recentCount(clientKey, windowMs) {
      const since = new Date(Date.now() - windowMs).toISOString();
      const { count, error } = await supabase
        .from(TABLE)
        .select("id", { count: "exact", head: true })
        .eq("client_hash", clientKey)
        .gte("created_at", since);
      if (error) throw new Error(`recentCount failed: ${error.message}`);
      return count ?? 0;
    },

    async save(message, meta) {
      const { error } = await supabase.from(TABLE).insert({
        name: message.name,
        email: message.email,
        message: message.message,
        client_hash: meta.clientKey,
        user_agent: meta.userAgent.slice(0, 300),
      });
      if (error) throw new Error(`insert failed: ${error.message}`);
    },
  };
}

/** Optional email notification via Resend's HTTP API. */
export function getContactNotifier(): ContactNotifier | null {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFY_TO;
  const from = process.env.CONTACT_NOTIFY_FROM;
  if (!apiKey || !to || !from) return null;

  return {
    async notify(message) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: message.email,
          subject: `New portfolio message from ${message.name}`,
          text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    },
  };
}

/**
 * Hash the client IP with a server secret so raw IPs are never stored.
 */
export async function hashClient(ip: string): Promise<string> {
  const salt = process.env.CONTACT_HASH_SALT ?? "portfolio-contact";
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
