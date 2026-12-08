import { Boxes, Code2, Database, Server, Wrench, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { stack } from "@/content/stack";
import { cn, pad } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  frontend: Boxes,
  backend: Server,
  databases: Database,
  languages: Code2,
  tools: Wrench,
};

export function Stack() {
  const total = stack.reduce((n, g) => n + g.items.length, 0);

  return (
    <Section
      id="stack"
      index={4}
      kicker="Tech stack"
      title="stack.config"
      description="The tools I reach for, grouped by layer — from the interface down to the database."
    >
      <Reveal>
        <p className="mb-8 font-mono text-xs text-dim">
          <span className="text-signal">✓</span> loaded {total} modules across {stack.length} layers
        </p>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {stack.map((group, gi) => {
          const Icon = icons[group.id] ?? Boxes;
          return (
            <Reveal
              key={group.id}
              delay={gi * 0.06}
              className={cn(gi === stack.length - 1 && stack.length % 3 === 2 && "lg:col-span-2")}
            >
              <div className="h-full rounded-lg border border-line bg-panel/60 transition-colors hover:border-line-strong">
                <div className="flex items-center justify-between border-b border-line px-5 py-4">
                  <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-fg">
                    <Icon size={17} aria-hidden className="text-signal" />
                    {group.title}
                  </h3>
                  <span className="font-mono text-[11px] text-dim">
                    {group.path} · {pad(group.items.length)}
                  </span>
                </div>
                <ul className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="group flex items-center gap-3 rounded-md border border-transparent p-2 transition-colors hover:border-line hover:bg-panel-2"
                    >
                      <span
                        aria-hidden
                        className="grid size-9 shrink-0 place-items-center rounded-md border border-line-strong bg-bg font-mono text-xs font-semibold text-muted transition-[color,border-color,box-shadow] group-hover:border-signal/60 group-hover:text-signal group-hover:shadow-[0_0_16px_-4px_var(--color-signal)]"
                      >
                        {item.glyph}
                      </span>
                      <span className="text-sm text-fg">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
