import { ArrowDownRight, FileText, MapPin, Radio, Send } from "lucide-react";
import { Portrait } from "@/components/hero/portrait";
import { TechBackground } from "@/components/hero/tech-background";
import { TemplateNotice } from "@/components/layout/template-notice";
import { ButtonLink } from "@/components/ui/button-link";
import { Counter } from "@/components/ui/counter";
import { Reveal } from "@/components/ui/reveal";
import { Typewriter } from "@/components/ui/typewriter";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-heading" className="relative isolate overflow-hidden">
      <TechBackground />

      <div className="mx-auto grid min-h-[100svh] w-full max-w-6xl items-center gap-16 px-5 pt-28 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pt-32">
        <div className="lg:col-span-7">
          <TemplateNotice className="mb-8" />

          <Reveal>
            <p className="font-mono text-sm text-muted">
              <span className="text-signal">~/home</span> <span className="text-dim">$</span> whoami
            </p>
          </Reveal>

          <h1
            id="home-heading"
            className="mt-5 font-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.95] font-bold tracking-tight text-fg uppercase"
          >
            {site.name}
          </h1>

          <Reveal delay={0.1}>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xl font-medium text-fg sm:text-2xl">
              <span className="text-signal text-glow">{site.role}</span>
              <span aria-hidden className="text-dim">{"//"}</span>
              <Typewriter phrases={site.focusAreas} className="font-mono text-base text-muted sm:text-lg" />
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{site.intro}</p>
          </Reveal>

          <Reveal delay={0.26} className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#projects">
              View Projects
              <ArrowDownRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Contact Me
              <Send size={15} aria-hidden />
            </ButtonLink>
            {site.resume && (
              <ButtonLink href={site.resume} variant="ghost" external>
                <FileText size={15} aria-hidden /> Résumé
              </ButtonLink>
            )}
          </Reveal>

          <Reveal delay={0.34}>
            <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs tracking-wider uppercase">
              <div className="flex items-center gap-2">
                <MapPin size={13} aria-hidden className="text-signal" />
                <dt className="text-dim">Loc:</dt>
                <dd className="text-muted">{site.location}</dd>
              </div>
              <div className="flex items-center gap-2">
                <Radio size={13} aria-hidden className="text-signal" />
                <dt className="text-dim">Status:</dt>
                <dd className="text-muted">{site.availability}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-5">
          <Portrait />
        </Reveal>
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
        <Reveal>
          <dl className="grid grid-cols-2 overflow-hidden rounded-lg border border-line bg-panel/50 backdrop-blur-sm md:grid-cols-4">
            {site.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={[
                  "relative p-5 sm:p-7",
                  i % 2 === 1 ? "border-l border-line" : "",
                  i >= 2 ? "border-t border-line md:border-t-0" : "",
                  i === 2 ? "md:border-l" : "",
                ].join(" ")}
              >
                <dt className="font-mono text-[11px] tracking-[0.16em] text-dim uppercase">{stat.label}</dt>
                <dd className="mt-2 font-display text-4xl font-semibold text-fg sm:text-5xl">
                  {stat.value === null ? (
                    <span className="text-dim" title="Not set yet — edit content/site.ts">
                      --<span className="sr-only">not set</span>
                    </span>
                  ) : (
                    <Counter value={stat.value} suffix={stat.suffix} />
                  )}
                </dd>
                <span aria-hidden className="absolute top-3 right-4 font-mono text-[10px] text-dim">
                  0{i + 1}
                </span>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
