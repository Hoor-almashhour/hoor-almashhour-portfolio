"use client";

import { site } from "@/content/site";
import { useI18n } from "@/lib/i18n/use-i18n";
import { cn } from "@/lib/utils";

/** Honest banner shown while the site still contains placeholder content. */
export function TemplateNotice({ className }: { className?: string }) {
  const { t } = useI18n();
  if (!site.templateMode) return null;
  const copy = t.templateNotice;
  return (
    <div
      role="note"
      className={cn(
        "rounded-md border border-amber/30 bg-amber/[0.06] px-4 py-2.5 font-mono text-[11px] leading-relaxed text-amber sm:text-xs",
        className,
      )}
    >
      <span aria-hidden>⚠ </span>
      {copy.lead} <strong className="font-semibold">{copy.sample}</strong> {copy.mid}{" "}
      <code dir="ltr" className="text-fg">/content</code> {copy.then}{" "}
      <code dir="ltr" className="text-fg">templateMode: false</code>.
    </div>
  );
}
