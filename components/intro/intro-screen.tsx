"use client";

import { AnimatePresence, motion, useReducedMotion, useTransform } from "framer-motion";
import { Fragment, useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { useCountdown } from "@/hooks/use-countdown";
import { useI18n } from "@/lib/i18n/use-i18n";
import { IntroBackground } from "./intro-background";
import { INTRO_ACTIVE_ATTR, INTRO_SEEN_ATTR } from "./intro-session";

const subscribeNever = () => () => {};
const readSeenFlag = () => document.documentElement.hasAttribute(INTRO_SEEN_ATTR);

type IntroScreenProps = {
  /** Overrides the localized title. */
  title?: string;
  /** Overrides the localized subtitle. */
  subtitle?: string;
  /** How long the intro stays before revealing the site. */
  durationMs?: number;
};

/**
 * Full-screen intro shown on the first page view of a browser session.
 *
 * - Server-rendered so it covers the page from the very first paint.
 * - Entrance animations are CSS, so the text shows even before hydration.
 * - A CSS failsafe hides it if JavaScript never runs — nobody gets stuck.
 * - Framer Motion handles the exit, then the component unmounts entirely.
 */
export function IntroScreen({ title: titleProp, subtitle: subtitleProp, durationMs = 5000 }: IntroScreenProps) {
  const { t, locale } = useI18n();
  const title = titleProp ?? t.intro.title;
  const subtitle = subtitleProp ?? t.intro.subtitle;
  // Repeat view in this session: the head script flagged <html> and CSS already hides us.
  const seen = useSyncExternalStore(subscribeNever, readSeenFlag, () => false);
  const [dismissed, setDismissed] = useState(false);
  const [mounted, setMounted] = useState(true);
  const reduceMotion = useReducedMotion();
  const visible = !seen && !dismissed;

  const finish = useCallback(() => setDismissed(true), []);

  const { secondsLeft, progress } = useCountdown(durationMs, {
    onComplete: finish,
    paused: !visible,
    creditPageLoadMs: 1000,
  });
  const percent = useTransform(progress, (v) => `${Math.round(v * 100)}%`);

  // Lock page scroll and allow Escape to skip while the intro is up.
  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    root.setAttribute(INTRO_ACTIVE_ATTR, "");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      root.removeAttribute(INTRO_ACTIVE_ATTR);
      window.removeEventListener("keydown", onKey);
    };
  }, [visible, finish]);

  if (seen || !mounted) return null;

  const words = title.toUpperCase().split(" ");
  const wordOffsets = words.map((_, i) => words.slice(0, i).join("").length);
  // Arabic letters join to their neighbours, so animate whole words, never single letters.
  const animateByWord = locale === "ar";

  return (
    <AnimatePresence onExitComplete={() => setMounted(false)}>
      {visible && (
        <motion.div
          key="intro"
          role="status"
          aria-label={`${title}. ${subtitle}`}
          className="intro-screen fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-intro-bg px-4 sm:px-6"
          exit={
            reduceMotion
              ? { opacity: 0, transition: { duration: 0.3 } }
              : { opacity: 0, scale: 1.04, filter: "blur(8px)", transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] } }
          }
        >
          <IntroBackground />

          {/* Top progress bar, like the reference */}
          <motion.div
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute inset-x-0 top-0 h-[3px] origin-left bg-[linear-gradient(90deg,var(--color-intro-accent-2),var(--color-intro-accent))] shadow-[0_0_14px_color-mix(in_oklab,var(--color-intro-accent)_75%,transparent)] rtl:origin-right rtl:bg-[linear-gradient(270deg,var(--color-intro-accent-2),var(--color-intro-accent))]"
          />

          <div aria-hidden className="relative max-w-2xl text-center text-intro-fg">
            <p className="intro-title font-display text-[1.65rem] leading-[1.1] font-bold tracking-[0.08em] text-intro-fg/95 sm:text-5xl sm:tracking-[0.14em] md:text-6xl">
              {words.map((word, w) => (
                <Fragment key={w}>
                  {w > 0 && " "}
                  <span className="inline-block whitespace-nowrap">
                    {animateByWord ? (
                      <span className="intro-char" style={{ animationDelay: `${0.15 + w * 0.18}s` }}>
                        {word}
                      </span>
                    ) : (
                      [...word].map((ch, c) => (
                        <span key={c} className="intro-char" style={{ animationDelay: `${0.15 + (wordOffsets[w]! + c) * 0.04}s` }}>
                          {ch}
                        </span>
                      ))
                    )}
                    {/* Caret lives inside the last word so it never wraps onto its own line */}
                    {w === words.length - 1 && (
                      <span className="intro-caret ms-[0.15em] inline-block h-[0.8em] w-[0.12em] translate-y-[0.06em] bg-intro-accent" />
                    )}
                  </span>
                </Fragment>
              ))}
            </p>

            <p className="intro-fade mx-auto mt-4 max-w-xl px-2 text-sm leading-relaxed tracking-wide text-intro-fg/85 sm:mt-5 sm:text-base sm:tracking-[0.15em] md:text-lg [animation-delay:0.9s]">
              {subtitle}
            </p>

            <div className="intro-fade mt-7 flex flex-col items-center gap-3 sm:mt-9 [animation-delay:1.2s]">
              <p className="text-sm font-bold text-intro-fg/90 tabular-nums sm:text-lg">
                {t.intro.redirecting(secondsLeft)}
              </p>
              <div className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.2em] text-intro-mono/80 light:text-intro-mono">
                <span className="relative block h-px w-28 overflow-hidden bg-intro-fg/10 sm:w-40">
                  <motion.span
                    style={{ scaleX: progress }}
                    className="absolute inset-0 origin-left bg-intro-accent shadow-[0_0_8px_var(--color-intro-accent)] rtl:origin-right"
                  />
                </span>
                <motion.span className="w-10 text-start tabular-nums">{percent}</motion.span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={finish}
            className="intro-fade absolute end-4 bottom-4 rounded-full border border-intro-fg/15 bg-intro-chip/30 px-4 py-2 font-mono text-[0.7rem] tracking-[0.2em] text-intro-fg/70 uppercase backdrop-blur-sm transition-colors [animation-delay:1.5s] hover:border-intro-accent/60 hover:text-intro-fg sm:end-6 sm:bottom-6 light:bg-intro-chip/70 light:text-intro-fg/80"
          >
            {t.intro.skip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
