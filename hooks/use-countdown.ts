"use client";

import { useMotionValue, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Options = {
  /** Called once when the countdown reaches zero. */
  onComplete?: () => void;
  /** Pause the countdown (e.g. while it is hidden). */
  paused?: boolean;
  /**
   * Credit up to this much time already spent loading the page (measured from
   * navigation start), so slow hydration doesn't make the visitor wait longer.
   */
  creditPageLoadMs?: number;
};

/**
 * rAF-driven countdown. Returns whole seconds left (re-renders once per second)
 * and a 0→1 progress motion value (updates every frame without re-rendering).
 * Time is derived from timestamps, so it never drifts, and it cleans up on unmount.
 */
export function useCountdown(
  durationMs: number,
  { onComplete, paused = false, creditPageLoadMs = 0 }: Options = {},
): { secondsLeft: number; progress: MotionValue<number> } {
  const [secondsLeft, setSecondsLeft] = useState(Math.ceil(durationMs / 1000));
  const progress = useMotionValue(0);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (paused) return;

    const now = performance.now();
    const start = now - Math.min(now, creditPageLoadMs);
    let frame = 0;

    const tick = () => {
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, durationMs - elapsed);
      progress.set(Math.min(1, elapsed / durationMs));
      setSecondsLeft(Math.ceil(remaining / 1000));

      if (remaining <= 0) {
        onCompleteRef.current?.();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [durationMs, paused, creditPageLoadMs, progress]);

  return { secondsLeft, progress };
}
