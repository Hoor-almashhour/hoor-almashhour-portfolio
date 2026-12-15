import type { ReactNode } from "react";
import type { ProjectCategory } from "@/content/types";

/**
 * Generated, clearly-abstract preview used until a real screenshot is added.
 * Each category gets its own motif: UI wireframe, API terminal, or both.
 */
export function ProjectVisual({ category, seed }: { category: ProjectCategory; seed: number }) {
  // Decorative mock-ups of code/UI: always laid out left-to-right.
  return (
    <div aria-hidden dir="ltr" className="absolute inset-0 bg-dots">
      <div className="absolute inset-0 bg-gradient-to-br from-signal/[0.06] via-transparent to-pulse/[0.05]" />
      <div className="absolute inset-x-5 top-12 bottom-4 sm:inset-x-6">
        {category === "frontend" && <UiMock seed={seed} />}
        {category === "backend" && <ApiMock seed={seed} />}
        {category === "fullstack" && (
          <div className="grid h-full grid-cols-5 gap-3">
            <div className="col-span-3">
              <UiMock seed={seed} compact />
            </div>
            <div className="col-span-2">
              <DbMock />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Window({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-md border border-line-strong bg-bg/80 shadow-2xl">
      <div className="flex items-center gap-1 border-b border-line px-2.5 py-1.5">
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-signal/60" />
        <span className="ml-2 h-1.5 w-1/3 rounded-full bg-line" />
      </div>
      <div className="flex-1 p-3">{children}</div>
    </div>
  );
}

function UiMock({ seed, compact }: { seed: number; compact?: boolean }) {
  const cols = seed % 2 === 0 ? 3 : 2;
  return (
    <Window>
      <div className="flex h-full flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="h-2 w-10 rounded-full bg-signal/70" />
          <span className="flex gap-1.5">
            <span className="h-1.5 w-6 rounded-full bg-line-strong" />
            <span className="h-1.5 w-6 rounded-full bg-line-strong" />
            {!compact && <span className="h-1.5 w-6 rounded-full bg-line-strong" />}
          </span>
        </div>
        <span className="mt-1 h-3 w-3/4 rounded-sm bg-fg/20" />
        <span className="h-2 w-1/2 rounded-sm bg-fg/10" />
        <span className="h-4 w-16 rounded-sm bg-signal/40" />
        <div className={`mt-auto grid gap-2 ${cols === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
          {Array.from({ length: cols }, (_, i) => (
            <span key={i} className="h-8 rounded-sm border border-line bg-panel-2 sm:h-10" />
          ))}
        </div>
      </div>
    </Window>
  );
}

const endpoints = [
  ["GET", "/api/v1/users", "200"],
  ["POST", "/api/v1/auth/token", "201"],
  ["GET", "/api/v1/orders?page=2", "200"],
  ["PATCH", "/api/v1/orders/:id", "204"],
  ["DELETE", "/api/v1/sessions", "401"],
] as const;

function ApiMock({ seed }: { seed: number }) {
  const rows = [...endpoints.slice(seed % 3), ...endpoints.slice(0, seed % 3)];
  return (
    <Window>
      <div className="space-y-1.5 font-mono text-[9px] leading-tight sm:text-[10px]">
        <p className="text-dim">$ curl -s api.local/health</p>
        <p className="text-signal">{"{ status: \"ok\", uptime: \"99.9%\" }"}</p>
        {rows.map(([method, path, code]) => (
          <p key={path} className="flex gap-2 truncate">
            <span className={method === "GET" ? "text-signal" : "text-amber"}>{method.padEnd(6, " ")}</span>
            <span className="truncate text-muted">{path}</span>
            <span className={`ml-auto ${code.startsWith("2") ? "text-signal/80" : "text-danger"}`}>{code}</span>
          </p>
        ))}
      </div>
    </Window>
  );
}

function DbMock() {
  return (
    <div className="flex h-full flex-col gap-2">
      {["users", "orders"].map((table) => (
        <div key={table} className="flex-1 rounded-md border border-line-strong bg-bg/80 p-2 font-mono text-[9px]">
          <p className="mb-1.5 border-b border-line pb-1 text-amber">▦ {table}</p>
          <p className="text-muted">
            <span className="text-signal">id</span> uuid
          </p>
          <p className="text-muted">created_at</p>
          <p className="text-dim">…</p>
        </div>
      ))}
    </div>
  );
}
