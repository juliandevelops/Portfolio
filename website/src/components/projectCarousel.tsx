"use client";

import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export type ProjectCarouselProps = {
  images: string[];
  altPrefix: string;
};

export default function ProjectCarousel({
  props,
  projectName,
}: {
  props: ProjectCarouselProps;
  projectName: string;
}) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const total = props.images.length;

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      else if (event.key === "ArrowLeft") goPrev();
      else if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen, goPrev, goNext]);

  if (total === 0) return null;

  const currentSrc = props.images[index].startsWith("/")
    ? props.images[index]
    : `/projects/${projectName}/${props.images[index]}`;

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)]">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={currentSrc}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src={currentSrc}
                alt={`${props.altPrefix} screenshot ${index + 1}`}
                fill
                sizes="(max-width: 1160px) 100vw, 1100px"
                className="object-contain p-3"
              />
            </m.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Inspect screenshot fullscreen"
          className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--surface-border-strong)] bg-[#141414]/80 text-[var(--headline-color)] backdrop-blur-sm transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border-strong)] bg-[#141414]/85 text-[var(--headline-color)] backdrop-blur-sm transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border-strong)] bg-[#141414]/85 text-[var(--headline-color)] backdrop-blur-sm transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {props.images.map((_, i) => (
            <button
              key={`dot-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View screenshot ${i + 1}`}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${
                i === index
                  ? "w-6 bg-[var(--accent-color)]"
                  : "w-1.5 bg-[var(--surface-border-strong)] hover:bg-[var(--muted-text)]"
              }`}
            />
          ))}
        </div>
        <span className="text-xs tabular-nums text-[var(--muted-text)]">
          {index + 1} / {total}
        </span>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${props.altPrefix} screenshot preview`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <m.button
              type="button"
              aria-label="Close preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 cursor-default bg-black/85 backdrop-blur-sm"
            />
            <m.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 h-[82vh] w-full max-w-5xl overflow-hidden rounded-xl border border-[var(--surface-border-strong)] bg-[var(--background)] p-4"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--surface-border-strong)] bg-[var(--surface-subtle)] text-[var(--headline-color)] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative h-full w-full">
                <Image
                  src={currentSrc}
                  alt={`${props.altPrefix} screenshot ${index + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
