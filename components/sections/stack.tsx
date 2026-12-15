"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { LogoMarquee, type MarqueeItem } from "@/components/stack/logo-marquee";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { messages } from "@/lib/i18n/messages";
import { useI18n } from "@/lib/i18n/use-i18n";
import { pad } from "@/lib/utils";

export function Stack() {
  const { t, content } = useI18n();
  const { stack } = content;
  const copy = t.sections.stack;
  const total = stack.reduce((n, g) => n + g.items.length, 0);
  const [paused, setPaused] = useState(false);

  const items: MarqueeItem[] = stack.flatMap((group) =>
    group.items.map((item) => ({ name: item.name, glyph: item.glyph, layer: group.title })),
  );
  // Two counter-weighted rows read richer than one long strip and keep each loop short.
  const split = Math.ceil(items.length / 2);
  const rows = [items.slice(0, split), items.slice(split)];

  return (
    <Section
      id="stack"
      index={3}
      kicker={copy.kicker}
      title={copy.title}
      code={messages.en.sections.stack.title}
      description={copy.description}
      className="overflow-x-clip"
    >
      <Reveal>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs text-dim">
            <span className="text-signal">✓</span> {t.stack.loaded(total, stack.length)}
          </p>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 font-mono text-[11px] tracking-wider text-muted uppercase transition-colors hover:border-line-strong hover:text-fg motion-reduce:hidden"
          >
            {paused ? <Play size={12} aria-hidden /> : <Pause size={12} aria-hidden />}
            {paused ? t.stack.play : t.stack.pause}
          </button>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        {/* Full-bleed so the strip runs edge to edge while the header stays in the column. */}
        <div data-paused={paused || undefined} className="logo-marquee-stage relative mx-[calc(50%-50vw)] space-y-4 sm:space-y-5">
          {rows.map((row, i) => (
            <LogoMarquee key={i} items={row} secondsPerItem={i === 0 ? 3.4 : 4.1} label={t.stack.listLabel} />
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.14}>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-wider text-dim uppercase">
          {stack.map((group) => (
            <li key={group.id} className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 rounded-full bg-signal/70" />
              <span className="text-muted">{group.title}</span>
              <span dir="ltr">{pad(group.items.length)}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
