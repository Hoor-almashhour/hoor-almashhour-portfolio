import type { Capability } from "./types";

/**
 * Backend capability showcase. Snippets are illustrative patterns —
 * the "Security" entry mirrors this site's real contact endpoint
 * (see lib/contact/service.ts).
 */
export const capabilities: Capability[] = [
  {
    id: "rest",
    title: "REST APIs",
    label: "api.rest",
    summary:
      "Resource-oriented endpoints with typed contracts, consistent errors and sensible caching.",
    points: [
      "Predictable routes, status codes and error envelopes",
      "Schema validation at the boundary",
      "HTTP caching headers where data allows it",
    ],
    snippet: {
      filename: "app/api/projects/[id]/route.ts",
      code: `export async function GET(_req: Request, ctx: RouteContext<"/api/projects/[id]">) {
  const { id } = await ctx.params;
  const project = await db.projects.findById(id);

  if (!project) {
    return Response.json({ error: "not_found" }, { status: 404 });
  }

  return Response.json(project, {
    headers: { "Cache-Control": "s-maxage=60, stale-while-revalidate=300" },
  });
}`,
    },
  },
  {
    id: "auth",
    title: "Authentication",
    label: "auth.session",
    summary:
      "Session and token-based auth with server-side verification on every protected request.",
    points: [
      "Verify the user on the server, never trust the client",
      "OAuth providers, magic links and password flows",
      "Role checks close to the data they protect",
    ],
    snippet: {
      filename: "lib/auth/require-user.ts",
      code: `export async function requireUser(role?: Role) {
  const supabase = await createServerClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) throw new HttpError(401, "unauthenticated");
  if (role && data.user.app_metadata.role !== role) {
    throw new HttpError(403, "forbidden");
  }
  return data.user;
}`,
    },
  },
  {
    id: "database",
    title: "Database Architecture",
    label: "db.schema",
    summary:
      "Normalised relational models with constraints, indexes and row-level security policies.",
    points: [
      "Constraints enforce integrity at the database layer",
      "Indexes designed around real query patterns",
      "Row Level Security as a second line of defence",
    ],
    snippet: {
      filename: "supabase/migrations/001_projects.sql",
      code: `create table public.projects (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references auth.users (id) on delete cascade,
  title       text not null check (char_length(title) between 3 and 120),
  created_at  timestamptz not null default now()
);

create index projects_owner_created_idx on public.projects (owner_id, created_at desc);

alter table public.projects enable row level security;

create policy "owners read their projects" on public.projects
  for select using (auth.uid() = owner_id);`,
    },
  },
  {
    id: "server",
    title: "Server-Side Development",
    label: "server.runtime",
    summary:
      "Server Components, Route Handlers and caching strategies that keep work off the client.",
    points: [
      "Data fetched and rendered on the server",
      "Explicit caching with revalidation",
      "Secrets and business logic never reach the browser",
    ],
    snippet: {
      filename: "lib/data/stats.ts",
      code: `import { cacheLife, cacheTag } from "next/cache";

export async function getDashboardStats(teamId: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("stats:" + teamId);

  const [users, revenue] = await Promise.all([
    db.users.countByTeam(teamId),
    db.payments.sumByTeam(teamId),
  ]);
  return { users, revenue };
}`,
    },
  },
  {
    id: "security",
    title: "Security",
    label: "sec.guard",
    summary:
      "Defence in depth: validation, abuse protection and least-privilege access to data.",
    points: [
      "Strict server-side validation of every input",
      "Rate limiting and bot traps on public endpoints",
      "Service credentials stay server-only",
    ],
    snippet: {
      filename: "lib/contact/service.ts  // live on this site",
      code: `export async function processContact(raw: unknown, ctx: ContactContext) {
  // Honeypot + timing trap: bots get a generic 200, nothing is stored.
  if (isLikelyBot(raw, now)) return { status: 200, body: { ok: true } };

  const validation = validateContact(raw);
  if (!validation.success) {
    return { status: 400, body: { ok: false, error: "validation" } };
  }

  if (!ctx.rateLimiter.allow(ctx.clientKey)) {
    return { status: 429, body: { ok: false, error: "rate_limited" } };
  }

  // Never pretend: no backend configured means an honest 503.
  if (!ctx.store) {
    return { status: 503, body: { ok: false, error: "not_configured" } };
  }

  await ctx.store.save(validation.data, { clientKey, userAgent });
  return { status: 201, body: { ok: true } };
}`,
    },
  },
  {
    id: "integrations",
    title: "API Integration",
    label: "net.integrations",
    summary:
      "Resilient third-party integrations with timeouts, retries and typed responses.",
    points: [
      "Timeouts on every outbound request",
      "Retries with backoff for transient failures",
      "Responses validated before they are trusted",
    ],
    snippet: {
      filename: "lib/http/fetch-json.ts",
      code: `export async function fetchJson<T>(url: string, schema: ZodType<T>, retries = 2) {
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
      if (!res.ok) throw new HttpError(res.status, res.statusText);
      return schema.parse(await res.json());
    } catch (err) {
      if (attempt >= retries) throw err;
      await sleep(2 ** attempt * 250);
    }
  }
}`,
    },
  },
];
