import { site } from "@/content/site";

/**
 * Short boot sequence. Pure CSS: it fades itself out after ~1s, so it can
 * never trap content (even without JavaScript). Skipped on repeat visits in
 * the same session and when the user prefers reduced motion.
 */
export function BootScreen() {
  return (
    <div
      aria-hidden
      className="boot-screen pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-bg"
    >
      <div className="w-64 font-mono text-xs text-muted">
        <p>
          <span className="text-signal">$</span> boot {site.initials.toLowerCase()}.portfolio
        </p>
        <p className="mt-1 text-dim">loading modules · ui · api · db</p>
        <div className="mt-4 h-px w-full bg-line">
          <div className="boot-bar h-px origin-left bg-signal shadow-[0_0_12px_var(--color-signal)]" />
        </div>
        <p className="mt-2 text-right text-signal">ready</p>
      </div>
    </div>
  );
}

/** Inline script (runs before paint) that skips the boot screen after the first view. */
export const bootScript = `try{if(sessionStorage.getItem("booted")){document.documentElement.setAttribute("data-booted","")}else{sessionStorage.setItem("booted","1")}}catch(e){}`;
