import Image from "next/image";
import { site } from "@/content/site";

/** Framed portrait with HUD details. Shows a labelled slot until a photo is set. */
export function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="frame-corners relative aspect-[4/5] overflow-hidden rounded-md border border-line bg-panel">
        {site.portrait ? (
          <Image
            src={site.portrait}
            alt={`Portrait of ${site.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 384px, 80vw"
            className="object-cover grayscale-[35%] transition-[filter] duration-500 hover:grayscale-0"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-dots">
            <div className="text-center">
              <p className="font-display text-7xl font-bold text-line-strong sm:text-8xl">{site.initials}</p>
              <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-dim uppercase">Image slot</p>
              <p className="mt-1 px-6 font-mono text-[11px] text-dim">
                Add <span className="text-muted">/public/profile.jpg</span>
                <br />
                then set <span className="text-muted">site.portrait</span>
              </p>
            </div>
          </div>
        )}

        {/* Scanning sweep */}
        <div aria-hidden className="absolute inset-x-0 h-16 animate-sweep bg-gradient-to-b from-transparent via-signal/15 to-transparent" />

        {/* HUD labels */}
        <div aria-hidden className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.2em] text-signal/80 uppercase">
          ID://{site.initials}
        </div>
        <div aria-hidden className="absolute right-4 bottom-3 font-mono text-[10px] tracking-[0.2em] text-dim uppercase">
          REC <span className="ml-1 inline-block size-1.5 animate-pulse-dot rounded-full bg-danger align-middle" />
        </div>
      </div>

      {/* Floating status chip */}
      <div className="absolute -bottom-5 -left-3 rounded-md border border-line bg-bg/90 px-3 py-2 font-mono text-[11px] shadow-xl backdrop-blur sm:-left-6">
        <p className="text-dim">
          role<span className="text-muted">:</span> <span className="text-signal">&quot;fullstack&quot;</span>
        </p>
        <p className="text-dim">
          layers<span className="text-muted">:</span> <span className="text-amber">[ui, api, db]</span>
        </p>
      </div>
    </div>
  );
}
