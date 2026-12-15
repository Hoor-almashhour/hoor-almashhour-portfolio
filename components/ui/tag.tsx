"use client";

import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n/use-i18n";
import { cn } from "@/lib/utils";

type TagProps = {
  children: ReactNode;
  tone?: "default" | "signal" | "amber";
  className?: string;
};

export function Tag({ children, tone = "default", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[11px] tracking-wide uppercase",
        tone === "default" && "border-line-strong bg-panel-2 text-muted",
        tone === "signal" && "border-signal/30 bg-signal/10 text-signal",
        tone === "amber" && "border-amber/30 bg-amber/10 text-amber",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Visible marker for placeholder content, so nothing fake reads as real. */
export function SampleBadge({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <Tag tone="amber" className={className}>
      <span aria-hidden className="me-1">●</span>
      {t.common.sample}
      <span className="sr-only">{t.common.sampleSr}</span>
    </Tag>
  );
}
