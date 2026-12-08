"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Braces, Database, KeyRound, Plug, Server, ShieldCheck, type LucideIcon } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { TerminalWindow } from "@/components/ui/terminal-window";
import type { Capability } from "@/content/types";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  rest: Braces,
  auth: KeyRound,
  database: Database,
  server: Server,
  security: ShieldCheck,
  integrations: Plug,
};

type Props = {
  capabilities: Capability[];
  /** Pre-rendered (server) code blocks keyed by capability id. */
  code: Record<string, ReactNode>;
};

/** Accessible tablist: arrow keys move between capabilities. */
export function CapabilityExplorer({ capabilities, code }: Props) {
  const [activeId, setActiveId] = useState(capabilities[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = capabilities.find((c) => c.id === activeId) ?? capabilities[0];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = capabilities.findIndex((c) => c.id === activeId);
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % capabilities.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + capabilities.length) % capabilities.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = capabilities.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActiveId(capabilities[next]!.id);
    tabRefs.current[next]?.focus();
  };

  if (!active) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Backend capabilities"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {capabilities.map((cap, i) => {
          const Icon = icons[cap.id] ?? Server;
          const selected = cap.id === activeId;
          return (
            <button
              key={cap.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`tab-${cap.id}`}
              aria-selected={selected}
              aria-controls={`panel-${cap.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(cap.id)}
              className={cn(
                "group relative flex shrink-0 items-center gap-3 rounded-md border px-4 py-3 text-left transition-colors lg:w-full",
                selected
                  ? "border-signal/40 bg-signal/[0.07] text-fg"
                  : "border-line bg-panel/50 text-muted hover:border-line-strong hover:text-fg",
              )}
            >
              <Icon size={17} aria-hidden className={selected ? "text-signal" : "text-dim group-hover:text-muted"} />
              <span className="font-display text-[15px] font-medium whitespace-nowrap">{cap.title}</span>
              <span className="ml-auto hidden font-mono text-[10px] text-dim lg:inline">{cap.label}</span>
              {selected && (
                <motion.span
                  layoutId="cap-indicator"
                  aria-hidden
                  className="absolute top-2 bottom-2 left-0 hidden w-0.5 rounded-full bg-signal shadow-[0_0_10px_var(--color-signal)] lg:block"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="min-w-0 lg:col-span-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5">
              <h3 className="font-display text-2xl font-semibold text-fg">{active.title}</h3>
              <p className="mt-2 text-muted">{active.summary}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                {active.points.map((p) => (
                  <li key={p} className="flex gap-2 rounded-md border border-line bg-panel/50 p-3 text-sm text-muted">
                    <span aria-hidden className="font-mono text-signal">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <TerminalWindow title={active.snippet.filename} status={active.snippet.filename.includes(".sql") ? "sql" : "typescript"} bodyClassName="p-4 sm:p-5">
              {code[active.id]}
            </TerminalWindow>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
