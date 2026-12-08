import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** Honest banner shown while the site still contains placeholder content. */
export function TemplateNotice({ className }: { className?: string }) {
  if (!site.templateMode) return null;
  return (
    <div
      role="note"
      className={cn(
        "rounded-md border border-amber/30 bg-amber/[0.06] px-4 py-2.5 font-mono text-[11px] leading-relaxed text-amber sm:text-xs",
        className,
      )}
    >
      <span aria-hidden>⚠ </span>
      Template mode — entries marked <strong className="font-semibold">SAMPLE</strong> are placeholders. Edit{" "}
      <code className="text-fg">/content</code> and set <code className="text-fg">templateMode: false</code>.
    </div>
  );
}
