"use client";

import { ArrowDownRight, Download, MapPin, Radio, Send } from "lucide-react";
import { Portrait } from "@/components/hero/portrait";
import { TechBackground } from "@/components/hero/tech-background";
import { TemplateNotice } from "@/components/layout/template-notice";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { Typewriter } from "@/components/ui/typewriter";
import { useI18n } from "@/lib/i18n/use-i18n";

export function Hero() {
  const { t, content, locale } = useI18n();
  const { site } = content;

  return (
    <section id="home" aria-labelledby="home-heading" className="relative isolate overflow-hidden">
      <TechBackground />

      <div className="mx-auto grid min-h-[100svh] w-full max-w-6xl items-center gap-16 px-5 pt-28 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pt-32">
        <div className="lg:col-span-7">
          

          <h1
            id="home-heading"
            className="mt-5 font-display text-[clamp(2.5rem,9vw,6rem)] leading-[0.95] lg:text-[clamp(3rem,6.8vw,6rem)] font-bold tracking-tight text-fg uppercase"
          >
            <span className="mb-3 block font-mono text-base font-medium tracking-[0.2em] text-signal normal-case sm:text-lg">
              {site.greeting}
            </span>
            {site.name}
          </h1>

          <Reveal delay={0.1}>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xl font-medium text-fg sm:text-2xl">
              <span className="text-signal text-glow">{site.role}</span>
              <span aria-hidden className="text-dim">{"//"}</span>
              <Typewriter key={locale} phrases={site.focusAreas} className="font-mono text-base text-muted sm:text-lg" />
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{site.intro}</p>
          </Reveal>

          <Reveal delay={0.26} className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#projects">
              {t.hero.viewProjects}
              <ArrowDownRight
                size={16}
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
              />
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              {t.hero.contactMe}
              
              <Send size={15} aria-hidden className="rtl:-scale-x-100" />
            </ButtonLink>
            
          </Reveal>

          
        </div>

        <Reveal delay={0.2} className="lg:col-span-5">
          <Portrait />
        </Reveal>
      </div>
    </section>
  );
}
