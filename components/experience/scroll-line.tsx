"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Timeline rail whose glowing progress line draws as the list scrolls by. */
export function ScrollLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="absolute start-[7px] top-2 bottom-2 w-px bg-line md:start-[183px]" />
      <motion.div
        aria-hidden
        style={{ scaleY }}
        className="absolute start-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-signal to-pulse shadow-[0_0_12px_var(--color-signal)] md:start-[183px]"
      />
      {children}
    </div>
  );
}
