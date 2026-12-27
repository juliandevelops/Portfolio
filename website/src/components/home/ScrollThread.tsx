"use client";

import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useState } from "react";

export default function ScrollThread() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    restDelta: 0.001,
  });

  const markerTop = useTransform(smooth, [0, 1], ["0%", "100%"]);
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(smooth, "change", (latest) => {
    setPercent(Math.round(Math.max(0, Math.min(1, latest)) * 100));
  });

  if (prefersReduced) return null;

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed bottom-10 right-4 top-20 z-20 hidden w-8 flex-col items-center justify-between xl:flex"
    >
      <div className="relative my-3 w-full flex-1">
        <svg
          viewBox="0 0 36 400"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M 18 0 C 26 60, 10 120, 18 180 C 26 240, 10 310, 18 400"
            stroke="rgba(238, 240, 243, 0.14)"
            strokeWidth="1"
            strokeDasharray="4 4"
            fill="none"
          />
          <m.path
            d="M 18 0 C 26 60, 10 120, 18 180 C 26 240, 10 310, 18 400"
            stroke="#E6A23C"
            strokeWidth="1.75"
            strokeLinecap="round"
            fill="none"
            style={{ pathLength: smooth }}
          />
        </svg>

        <m.div
          style={{ top: markerTop }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" className="block">
            <path d="M 8 14 L 2 4 L 8 7 L 14 4 Z" fill="#E6A23C" />
          </svg>
        </m.div>
      </div>

      <span className="text-[11px] tabular-nums text-[var(--muted-text)]">
        {percent}%
      </span>
    </aside>
  );
}
