"use client";

import Link from "next/link";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, Search } from "lucide-react";
import { useRef } from "react";
import AnimatedGlyph from "@/components/ui/AnimatedGlyph";
import Magnetic from "@/components/ui/Magnetic";
import CountUp from "@/components/ui/CountUp";
import HeroConsoleCard from "./HeroConsoleCard";

type HeroSectionProps = {
  totalProjects: number;
  activeCategories: number;
  publishedProjects: number;
};

export default function HeroSection({
  totalProjects,
  activeCategories,
  publishedProjects,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.88], [1, 0.32]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative mx-auto max-w-[1160px] px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16"
    >
      <m.div
        style={prefersReduced ? undefined : { y: parallaxY, opacity: parallaxOpacity }}
        className="grid items-center gap-12 will-change-transform lg:grid-cols-12 lg:gap-10"
      >
        <div className="lg:col-span-7">
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 flex items-center gap-3 font-mono text-[15px] text-[var(--headline-color)]"
          >
            <AnimatedGlyph className="h-8 w-8 shrink-0" />
            <span>juliandevelops</span>
          </m.div>

          <h1 className="text-[clamp(2.6rem,5.6vw,4.4rem)] font-semibold leading-[1.08] text-[var(--headline-color)]">
            <span className="block overflow-hidden">
              <m.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                building
              </m.span>
            </span>
            <span className="block overflow-hidden">
              <m.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                <span className="text-[var(--accent-color)]">secure</span> software
              </m.span>
            </span>
          </h1>

          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-[17px] leading-[1.68] text-[var(--text-color)] sm:text-[18px]"
          >
            I build privacy-first mobile and desktop software and explore cyber
            security topics with a clear, minimal focus.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent-color)] px-5 py-3 text-[15px] font-semibold text-[#141414] transition-colors hover:bg-[var(--accent-hover)] active:bg-[var(--accent-pressed)]"
              >
                <span>Explore work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </Magnetic>

            <Magnetic strength={0.18}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--surface-border-strong)] bg-[var(--surface-subtle)] px-5 py-3 text-[15px] font-medium text-[var(--headline-color)] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
              >
                Get in touch
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={openPalette}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-3 text-sm text-[var(--muted-text)] transition-colors hover:text-[var(--headline-color)]"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Quick jump</span>
              <kbd className="rounded border border-[var(--surface-border)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-color)]">
                ⌘K
              </kbd>
            </button>
          </m.div>

          <m.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.44 }}
            className="mt-8 text-sm text-[var(--muted-text)]"
          >
            <span className="font-medium text-[var(--headline-color)]">
              <CountUp value={totalProjects} />
            </span>{" "}
            projects across {activeCategories} categories ·{" "}
            <span className="font-medium text-[var(--headline-color)]">
              <CountUp value={publishedProjects} />
            </span>{" "}
            published · based in Stuttgart (DHBW)
          </m.p>
        </div>

        <m.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <HeroConsoleCard />
        </m.div>
      </m.div>

      <m.div
        style={prefersReduced ? undefined : { opacity: cueOpacity }}
        className="mt-14 hidden items-center justify-center sm:flex"
      >
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted-text)]">
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[var(--accent-color)]" />
        </span>
      </m.div>
    </section>
  );
}
