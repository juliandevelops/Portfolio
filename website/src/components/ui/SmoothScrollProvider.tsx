"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    if (prefersReduced || !isFinePointer) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleStop = () => lenis.stop();
    const handleStart = () => lenis.start();
    const handleScrollTo = (event: Event) => {
      const custom = event as CustomEvent<{ top: number }>;
      if (typeof custom.detail?.top === "number") {
        lenis.scrollTo(custom.detail.top, { duration: 0.9 });
      }
    };

    window.addEventListener("lenis-stop", handleStop);
    window.addEventListener("lenis-start", handleStart);
    window.addEventListener("lenis-scroll-to", handleScrollTo);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("lenis-stop", handleStop);
      window.removeEventListener("lenis-start", handleStart);
      window.removeEventListener("lenis-scroll-to", handleScrollTo);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
