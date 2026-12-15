"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { flushSync } from "react-dom";
import { useRef } from "react";
import { useI18n } from "@/lib/i18n/use-i18n";
import type { Locale, Theme } from "@/lib/preferences";
import { useTheme } from "@/lib/use-theme";
import { cn } from "@/lib/utils";

const locales: Array<{ id: Locale; short: string; name: string }> = [
  { id: "en", short: "EN", name: "English" },
  { id: "ar", short: "AR", name: "العربية" },
];

/** Segmented EN | AR switch. Always laid out LTR so the order never flips. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      dir="ltr"
      className={cn(
        "relative flex h-9 items-center rounded-full border border-line bg-panel/60 p-[3px] font-mono text-[11px] backdrop-blur-sm",
        className,
      )}
    >
      {locales.map((l, i) => {
        const active = locale === l.id;
        return (
          <div key={l.id} className="flex items-center">
            {i > 0 && <span aria-hidden className="mx-0.5 h-3 w-px bg-line-strong" />}
            <button
              type="button"
              aria-pressed={active}
              title={l.name}
              onClick={() => setLocale(l.id)}
              className={cn(
                "relative h-[28px] rounded-full px-2.5 font-semibold tracking-[0.12em] transition-colors",
                active ? "text-signal" : "text-dim hover:text-fg",
              )}
            >
              {active && (
                <motion.span
                  layoutId="locale-pill"
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-signal/12 ring-1 ring-signal/45 shadow-[0_0_14px_-4px_var(--color-signal)] light:shadow-none"
                  transition={{ type: "spring", stiffness: 480, damping: 38 }}
                />
              )}
              <span className="relative">{l.short}</span>
              {/* Accessible name keeps the visible "EN"/"AR" and adds the full language name. */}
              <span lang={l.id} className="sr-only">
                {" "}
                {l.name}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Sun/moon toggle. Uses a circular View Transition from the button when the
 * browser supports it, a short colour cross-fade otherwise, and an instant
 * switch for visitors who prefer reduced motion.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => flushSync(() => setTheme(next));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    if (!document.startViewTransition) {
      root.classList.add("theme-fade");
      apply();
      window.setTimeout(() => root.classList.remove("theme-fade"), 500);
      return;
    }

    const rect = buttonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {
        /* transition skipped — the theme is already applied */
      });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
      title={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
      className={cn(
        "relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-panel/60 text-muted backdrop-blur-sm transition-[color,border-color,box-shadow] duration-300 hover:border-signal/60 hover:text-signal hover:shadow-[0_0_16px_-4px_var(--color-signal)]",
        className,
      )}
    >
      {/* Icons are switched by CSS (the `light:` variant), so they are right before hydration. */}
      <Moon
        size={16}
        aria-hidden
        className="absolute transition-[transform,opacity] duration-500 ease-out light:scale-50 light:-rotate-90 light:opacity-0"
      />
      <Sun
        size={17}
        aria-hidden
        className="absolute scale-50 rotate-90 opacity-0 transition-[transform,opacity] duration-500 ease-out light:scale-100 light:rotate-0 light:opacity-100"
      />
    </button>
  );
}
