import type { CSSProperties } from "react";
import { monogramHex, techLogos } from "./tech-logos";

export type MarqueeItem = {
  name: string;
  glyph: string;
  /** Localised layer name, shown under the technology name. */
  layer: string;
};

type LogoMarqueeProps = {
  items: MarqueeItem[];
  /** Seconds per item for one full loop — higher is slower. */
  secondsPerItem?: number;
  label: string;
};

/**
 * Seamless right-to-left logo strip. The sequence is rendered twice and the
 * track slides by exactly one copy (-50%), so the loop has no seam or jump.
 * The track is pinned to LTR so the motion is identical in Arabic and English.
 * Pauses on hover and via `data-paused` on an ancestor; static under reduced motion.
 */
export function LogoMarquee({ items, secondsPerItem = 3.2, label }: LogoMarqueeProps) {
  const style = { "--marquee-duration": `${Math.max(items.length * secondsPerItem, 18)}s` } as CSSProperties;

  return (
    <div dir="ltr" className="logo-marquee">
      <div className="logo-marquee-track" style={style}>
        <ul className="logo-marquee-group" aria-label={label}>
          {items.map((item) => (
            <LogoTile key={item.name} item={item} />
          ))}
        </ul>
        <ul className="logo-marquee-group logo-marquee-clone" aria-hidden>
          {items.map((item) => (
            <LogoTile key={item.name} item={item} />
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Near-black brand colours would vanish on the dark theme — use the foreground instead. */
function brandColor(hex: string | undefined) {
  if (!hex) return "var(--color-signal)";
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance < 0.18 ? "var(--color-fg)" : `#${hex}`;
}

function LogoTile({ item }: { item: MarqueeItem }) {
  const logo = techLogos[item.name];
  const style = { "--brand": brandColor(logo?.hex ?? monogramHex[item.name]) } as CSSProperties;

  return (
    <li className="logo-marquee-item" style={style}>
      <div className="logo-tile group flex items-center gap-3.5 rounded-xl border border-line bg-panel/60 py-3 ps-3.5 pe-5 backdrop-blur-sm">
        {logo ? (
          <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="logo-mark size-8 shrink-0 sm:size-9">
            <path d={logo.path} fill="currentColor" />
          </svg>
        ) : (
          <span
            aria-hidden
            className="logo-mark grid size-8 shrink-0 place-items-center rounded-md border border-current font-mono text-[11px] font-semibold sm:size-9 sm:text-xs"
          >
            {item.glyph}
          </span>
        )}
        <span className="flex flex-col leading-tight">
          <span className="logo-name font-display text-[15px] font-semibold whitespace-nowrap sm:text-base">{item.name}</span>
          <span dir="auto" className="mt-0.5 text-left font-mono text-[10px] tracking-wider whitespace-nowrap text-dim uppercase">
            {item.layer}
          </span>
        </span>
      </div>
    </li>
  );
}
