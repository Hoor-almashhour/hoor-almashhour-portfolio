"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/button-link";
import { useI18n } from "@/lib/i18n/use-i18n";

export default function NotFound() {
  const { t } = useI18n();

  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-grid px-6">
      <div className="max-w-md text-center">
        <p className="font-mono text-sm text-signal">ERR 404</p>
        <h1 className="mt-3 font-display text-5xl font-bold text-fg">{t.notFound.title}</h1>
        <p className="mt-4 font-mono text-sm text-muted">
          <span dir="ltr">
            <span className="text-dim">$</span> cd ./this-page
          </span>
          <br />
          <span className="text-danger">{t.notFound.error}</span>
        </p>
        <Link href="/" className={buttonClasses("primary", "mt-8")}>
          {t.notFound.home}
        </Link>
      </div>
    </main>
  );
}
