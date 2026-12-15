"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n/use-i18n";


export function Portrait({ priority = true }: { priority?: boolean } = {}) {
  const { t, content } = useI18n();
  const { site } = content;

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="frame-corners relative aspect-[4/5] overflow-hidden rounded-md border border-line bg-panel">
        {site.portrait ? (
          <Image
            src={site.portrait}
            alt={t.hero.portraitAlt(site.name)}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 384px, 80vw"
            className="object-cover grayscale-[35%] transition-[filter] duration-500 hover:grayscale-0"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-dots">
            <div className="text-center">
              <p className="font-display text-7xl font-bold text-line-strong sm:text-8xl">{site.initials}</p>
              <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-dim uppercase">{t.hero.imageSlot}</p>
              <p className="mt-1 px-6 font-mono text-[11px] text-dim">
                {t.hero.add} <span dir="ltr" className="text-muted">/public/profile.jpg</span>
                <br />
                {t.hero.thenSet} <span dir="ltr" className="text-muted">site.portrait</span>
              </p>
            </div>
          </div>
        )}

        {/* Scanning sweep */}
        <div aria-hidden className="absolute inset-x-0 h-16 animate-sweep bg-gradient-to-b from-transparent via-signal/15 to-transparent" />

        {/* HUD labels */}
        <div aria-hidden className="absolute start-4 top-3 font-mono text-[10px] tracking-[0.2em] text-signal/80 uppercase">
          ID://{site.initials}
        </div>
       
      </div>

      {/* Floating status chip */}
      <div className="absolute -start-3 -bottom-5 rounded-md border border-line bg-bg/90 px-3 py-2 font-mono text-[11px] shadow-xl backdrop-blur sm:-start-6">
        <div dir="ltr">
          
        </div>
      </div>
    </div>
  );
}
