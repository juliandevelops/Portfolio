"use client";

import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState } from "react";

const MANIFESTO_TEXT =
  "At the focus of my work are privacy, security, and user experience. I believe user data is private and sensitive and should be treated accordingly. I do not collect personal data unless absolutely necessary, and tracking is never implemented — any future telemetry would be strictly optional.";

const WORDS = MANIFESTO_TEXT.split(" ");

function RevealWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <span className="relative mr-[0.26em] inline-block">
      <m.span style={{ opacity }}>{word}</m.span>
    </span>
  );
}

function ManifestoProgress({
  progress,
  litWords,
}: {
  progress: MotionValue<number>;
  litWords: number;
}) {
  return (
    <div className="mt-8 flex items-center gap-4 text-xs text-[var(--muted-text)]">
      <span className="tabular-nums text-[var(--accent-color)]">
        {litWords} of {WORDS.length} words
      </span>
      <span className="h-px w-20 bg-[var(--surface-border)]">
        <m.span
          style={{ scaleX: progress, transformOrigin: "0% 50%" }}
          className="block h-full w-full bg-[var(--accent-color)]"
        />
      </span>
    </div>
  );
}

function DesktopPinnedManifesto() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const [litWords, setLitWords] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setLitWords(Math.round(Math.max(0, Math.min(1, latest)) * WORDS.length));
  });

  return (
    <div ref={trackRef} className="relative hidden h-[155vh] lg:block">
      <div className="sticky top-28 flex min-h-[55vh] flex-col justify-center">
        <p className="max-w-4xl text-[clamp(1.4rem,2.8vw,2.25rem)] font-medium leading-[1.38] text-[var(--headline-color)]">
          {WORDS.map((word, index) => {
            const start = (index / WORDS.length) * 0.9;
            const end = start + (1 / WORDS.length) * 1.4;
            return (
              <RevealWord
                key={`desktop-${word}-${index}`}
                word={word}
                progress={scrollYProgress}
                range={[Math.min(start, 0.92), Math.min(end, 1)]}
              />
            );
          })}
        </p>
        <ManifestoProgress progress={scrollYProgress} litWords={litWords} />
      </div>
    </div>
  );
}

function MobileScrollManifesto() {
  const trackRef = useRef<HTMLDivElement>(null);
  // On mobile, the text block is shorter than the viewport, so using
  // ["start 0.88", "end 0.38"] keeps progress strictly increasing 0 -> 1.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.88", "end 0.38"],
  });
  const [litWords, setLitWords] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setLitWords(Math.round(Math.max(0, Math.min(1, latest)) * WORDS.length));
  });

  return (
    <div ref={trackRef} className="block py-6 lg:hidden">
      <p className="max-w-4xl text-[clamp(1.35rem,4.5vw,1.9rem)] font-medium leading-[1.4] text-[var(--headline-color)]">
        {WORDS.map((word, index) => {
          const start = (index / WORDS.length) * 0.9;
          const end = start + (1 / WORDS.length) * 1.4;
          return (
            <RevealWord
              key={`mobile-${word}-${index}`}
              word={word}
              progress={scrollYProgress}
              range={[Math.min(start, 0.92), Math.min(end, 1)]}
            />
          );
        })}
      </p>
      <ManifestoProgress progress={scrollYProgress} litWords={litWords} />
    </div>
  );
}

export default function ManifestoReveal() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className="py-6 sm:py-10">
        <p className="max-w-4xl text-[clamp(1.4rem,2.8vw,2.2rem)] font-medium leading-[1.38] text-[var(--headline-color)]">
          {MANIFESTO_TEXT}
        </p>
      </div>
    );
  }

  return (
    <>
      <MobileScrollManifesto />
      <DesktopPinnedManifesto />
    </>
  );
}
