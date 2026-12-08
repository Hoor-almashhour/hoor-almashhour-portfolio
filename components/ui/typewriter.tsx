"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Types and deletes a list of phrases in a loop.
 * The full list is always exposed to assistive tech; the animation is decorative.
 */
export function Typewriter({ phrases, className }: { phrases: string[]; className?: string }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const current = phrases[index % phrases.length] ?? "";

  useEffect(() => {
    if (reduce || phrases.length === 0) return;

    let delay = deleting ? 28 : 55;
    if (!deleting && length === current.length) delay = 1800;
    if (deleting && length === 0) delay = 350;

    const timer = setTimeout(() => {
      if (!deleting && length === current.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setLength((l) => l + (deleting ? -1 : 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [reduce, deleting, length, current.length, phrases.length]);

  const visible = reduce ? current : current.slice(0, length);

  return (
    <span className={className}>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden className="whitespace-nowrap">
        {visible}
        <span className="ml-0.5 inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] animate-blink bg-signal" />
      </span>
    </span>
  );
}
