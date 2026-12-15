import type { ReactNode } from "react";
import { cn, pad } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionProps = {
  id: string;
  index: number;
  /** Plain-language kicker, e.g. "About". */
  kicker: string;
  /** Heading. In English this is the terminal-style name, e.g. "profile.json". */
  title: string;
  /**
   * Terminal-style name of the section. When it differs from `title` (i.e. in
   * a translation) it is shown as a small code label next to the kicker.
   */
  code?: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

/** Section shell with the numbered, terminal-styled header used site-wide. */
export function Section({ id, index, kicker, title, code, description, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  const [base, ext] = splitTitle(title);

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("relative scroll-mt-20 py-24 sm:py-32", className)}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 sm:mb-16">
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-dim uppercase">
            <span className="text-signal">{pad(index)}</span>
            <span aria-hidden className="h-px w-10 bg-line-strong" />
            <span>{kicker}</span>
            {code && code !== title && (
              <span dir="ltr" className="font-mono text-[11px] tracking-normal text-dim/80 normal-case">
                <span aria-hidden className="text-signal/70">~/</span>
                {code}
              </span>
            )}
          </p>
          <h2
            id={headingId}
            className="mt-4 font-display text-4xl font-semibold tracking-tight text-fg sm:text-6xl"
          >
            {base}
            {ext && <span className="text-signal">{ext}</span>}
            <span aria-hidden className="ms-1 inline-block h-[0.8em] w-[0.45em] translate-y-[0.08em] animate-blink bg-signal/80" />
          </h2>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/** "profile.json" → ["profile", ".json"]; "open_channel()" → ["open_channel", "()"]. */
function splitTitle(title: string): [string, string] {
  const match = title.match(/^(.*?)(\.[\w]+|\(\)|\/)$/);
  return match ? [match[1]!, match[2]!] : [title, ""];
}
