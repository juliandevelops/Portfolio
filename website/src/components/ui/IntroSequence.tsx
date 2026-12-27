"use client";

import { AnimatePresence, m } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import Glyph from "@/components/Glyph";

/**
 * Module-level in-memory flag so the intro sequence plays once per full page
 * load/reload and never replays on client-side route transitions. Zero web
 * storage (localStorage / sessionStorage) is touched.
 */
let hasPlayedIntro = false;

const STEPS = [
  { id: "private", text: "private", isBrand: false },
  { id: "secure", text: "secure", isBrand: false },
  { id: "minimal", text: "minimal", isBrand: false },
  { id: "brand", text: "juliandevelops", isBrand: true },
] as const;

export default function IntroSequence() {
  const [visible, setVisible] = useState(!hasPlayedIntro);
  const [stepIndex, setStepIndex] = useState(0);

  const dismiss = useCallback(() => {
    hasPlayedIntro = true;
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || hasPlayedIntro) {
      const immediate = window.setTimeout(dismiss, 0);
      return () => window.clearTimeout(immediate);
    }

    const timers: number[] = [
      window.setTimeout(() => setStepIndex(1), 420),
      window.setTimeout(() => setStepIndex(2), 840),
      window.setTimeout(() => setStepIndex(3), 1260),
      window.setTimeout(dismiss, 1820),
    ];

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", handleKey);
    };
  }, [visible, dismiss]);

  const current = STEPS[stepIndex];

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          aria-hidden="true"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.12 }}
          transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
          className="intro-curtain fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-[#141414]"
          style={{ perspective: "1000px" }}
        >
          <div className="fixed right-6 top-6 sm:right-10 sm:top-8">
            <button
              type="button"
              onClick={dismiss}
              className="pointer-events-auto cursor-pointer rounded-md border border-[var(--surface-border)] px-3 py-1 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--headline-color)]"
            >
              Skip
            </button>
          </div>

          <div
            className="relative z-10 flex min-h-[120px] items-center justify-center px-6 text-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={current.id}
                initial={{
                  opacity: 0,
                  y: 18,
                  rotateX: 28,
                  filter: "blur(8px)",
                  scale: 0.94,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  filter: "blur(0px)",
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -22,
                  rotateX: -24,
                  filter: "blur(6px)",
                  scale: 1.04,
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center gap-3.5 will-change-transform sm:gap-5"
              >
                {current.isBrand && (
                  <Glyph
                    variant="primary"
                    className="h-[clamp(2.4rem,6vw,4.5rem)] w-[clamp(2.4rem,6vw,4.5rem)] shrink-0"
                  />
                )}
                <span
                  className={
                    current.isBrand
                      ? "font-mono text-[clamp(2rem,6vw,4.4rem)] font-medium text-[var(--headline-color)]"
                      : "text-[clamp(2.6rem,8vw,6rem)] font-semibold text-[var(--headline-color)]"
                  }
                >
                  {current.text}
                </span>
              </m.div>
            </AnimatePresence>
          </div>

          <div className="fixed inset-x-0 bottom-0 px-8 pb-10 sm:px-14">
            <div className="mx-auto h-[2px] w-full max-w-md overflow-hidden rounded-full bg-[var(--surface-border)]">
              <m.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full bg-[var(--accent-color)]"
              />
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
