"use client";

import { useI18n } from "@/lib/i18n/use-i18n";

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#main"
      className="sr-only z-[200] rounded-md bg-signal px-4 py-2 font-mono text-sm text-bg focus:not-sr-only focus:fixed focus:top-3 focus:start-3"
    >
      {t.common.skipToContent}
    </a>
  );
}
