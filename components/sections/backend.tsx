import { CapabilityExplorer } from "@/components/backend/capability-explorer";
import { CodeBlock } from "@/components/backend/code-block";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { capabilities } from "@/content/backend";

const hops = [
  { name: "Client", detail: "fetch()" },
  { name: "Edge", detail: "TLS · CDN" },
  { name: "Auth", detail: "verify session" },
  { name: "API", detail: "validate · handle" },
  { name: "Database", detail: "RLS · query" },
];

export function Backend() {
  const code = Object.fromEntries(capabilities.map((c) => [c.id, <CodeBlock key={c.id} code={c.snippet.code} />]));

  return (
    <Section
      id="backend"
      index={5}
      kicker="Backend showcase"
      title="server.runtime"
      description="What happens after the click: the server-side engineering behind secure, reliable products."
      className="bg-gradient-to-b from-transparent via-panel/40 to-transparent"
    >
      {/* Request lifecycle */}
      <Reveal className="mb-12">
        <div className="rounded-lg border border-line bg-panel/50 p-5 sm:p-6">
          <p className="mb-5 font-mono text-[11px] tracking-[0.18em] text-dim uppercase">
            request lifecycle <span className="text-signal">·</span> 1 round trip
          </p>
          <ol className="relative grid grid-cols-5 gap-2">
            <span aria-hidden className="absolute top-[18px] right-[10%] left-[10%] h-px bg-line-strong">
              <span className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 animate-flow rounded-full bg-signal shadow-[0_0_12px_var(--color-signal)]" />
            </span>
            {hops.map((hop, i) => (
              <li key={hop.name} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 grid size-9 place-items-center rounded-md border border-line-strong bg-bg font-mono text-[11px] text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-3 font-display text-sm font-medium text-fg sm:text-base">{hop.name}</span>
                <span className="mt-0.5 hidden font-mono text-[11px] text-dim sm:block">{hop.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal>
        <CapabilityExplorer capabilities={capabilities} code={code} />
      </Reveal>
    </Section>
  );
}
