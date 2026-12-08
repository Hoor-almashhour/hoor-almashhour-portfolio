"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { navItems } from "@/content/navigation";
import { site } from "@/content/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn, pad } from "@/lib/utils";

const sectionIds = navItems.flatMap((item) => [item.id, ...(item.alsoActiveFor ?? [])]);

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export function Navbar() {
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

  // Mobile menu: lock scroll, focus first link, close on Escape, trap Tab.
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
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-2.5 font-mono text-sm">
          <span className="grid size-8 place-items-center rounded-sm border border-signal/50 bg-signal/10 font-display text-xs font-bold text-signal transition-colors group-hover:bg-signal group-hover:text-bg">
            {site.initials}
          </span>
          <span className="sr-only"> — {site.name}, back to top</span>
          <span className="hidden text-muted sm:inline">
            <span className="text-fg">{site.initials.toLowerCase()}</span>@portfolio<span className="text-signal">:~$</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item, i) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative flex items-center gap-1.5 px-3 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors",
                    isActive ? "text-signal" : "text-muted hover:text-fg",
                  )}
                >
                  <span className={cn("text-[10px]", isActive ? "text-signal/70" : "text-dim")}>{pad(i)}</span>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-3 -bottom-px h-px bg-signal shadow-[0_0_10px_var(--color-signal)]"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted md:flex">
            <span aria-hidden className="size-1.5 animate-pulse-dot rounded-full bg-signal" />
            {site.availability}
          </span>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-10 place-items-center rounded-md border border-line text-fg transition-colors hover:border-signal/60 hover:text-signal lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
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
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t border-line bg-bg lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-5 py-6 sm:px-8">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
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
