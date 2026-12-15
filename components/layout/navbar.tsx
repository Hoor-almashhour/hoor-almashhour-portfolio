"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { navItems as baseNavItems } from "@/content/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { useI18n } from "@/lib/i18n/use-i18n";
import { cn, pad } from "@/lib/utils";
import { LanguageSwitcher, ThemeToggle } from "./preference-controls";


const sectionIds = baseNavItems.flatMap((item) => [item.id, ...(item.alsoActiveFor ?? [])]);

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export function Navbar() {
  const { t, content, dir } = useI18n();
  const { site, navItems } = content;
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 12,
    () => false,
  );
  const activeSection = useActiveSection(sectionIds);
  const activeId =
    navItems.find((item) => item.id === activeSection || item.alsoActiveFor?.includes(activeSection))?.id ??
    "home";

  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const focusables = Array.from(panel.querySelectorAll<HTMLElement>("a, button"));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-line bg-bg/75 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav aria-label={t.nav.primary} className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#home" className="group flex shrink-0 items-center rounded-md">
          {/* Latin wordmark: pinned to LTR and the Latin display face so it reads the same in Arabic. */}
          <span
            aria-hidden
            dir="ltr"
            className="inline-flex h-9 items-center rounded-md border border-signal/40 bg-signal/[0.08] px-2.5 font-[family-name:var(--font-chakra)] text-[15px] leading-none font-bold tracking-[0.12em] whitespace-nowrap transition-[background-color,border-color,box-shadow] duration-300 group-hover:border-signal group-hover:bg-signal/15 group-hover:shadow-[0_0_18px_-4px_var(--color-signal)] sm:h-10 sm:px-3 sm:text-lg"
          >
            <span className="text-fg">{site.initials}</span>
            <span className="text-signal">.</span>
            <span className="text-signal">DEV</span>
          </span>
          <span className="sr-only">{site.initials}.DEV — {site.name}, {t.nav.backToTopSr}</span>
        </a>

        <ul className="hidden items-center xl:flex">
          {navItems.map((item, i) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative flex items-center gap-1.5 px-2.5 py-2 font-mono text-xs tracking-[0.14em] whitespace-nowrap uppercase transition-colors",
                    isActive ? "text-signal" : "text-muted hover:text-fg",
                  )}
                >
                  <span className={cn("hidden text-[10px] 2xl:inline", isActive ? "text-signal/70" : "text-dim")}>{pad(i)}</span>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-2.5 -bottom-px h-px bg-gradient-to-r from-signal via-signal to-pulse shadow-[0_0_10px_var(--color-signal)] rtl:bg-gradient-to-l"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <span className="hidden items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[11px] whitespace-nowrap text-muted 2xl:flex">
            <span aria-hidden className="size-1.5 animate-pulse-dot rounded-full bg-signal" />
            {site.availability}
          </span>
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            className="grid size-10 place-items-center rounded-md border border-line text-fg transition-colors hover:border-signal/60 hover:text-signal xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => (open ? close() : setOpen(true))}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </nav>
    </header>

      {/* Sibling of <header>, not a child: the header's backdrop-filter would
          otherwise become the containing block for this fixed panel. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.siteNavigation}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t border-line bg-bg xl:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-5 py-6 sm:px-8">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: dir === "rtl" ? 12 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={activeId === item.id ? "location" : undefined}
                    className={cn(
                      "flex items-baseline gap-4 border-b border-line py-5 font-display text-3xl font-semibold transition-colors",
                      activeId === item.id ? "text-signal" : "text-fg hover:text-signal",
                    )}
                  >
                    <span className="font-mono text-xs text-dim">{pad(i)}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="mx-auto max-w-6xl px-5 pb-10 font-mono text-xs text-dim sm:px-8">
              <span className="text-signal">●</span> {site.availability} — {site.location}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
