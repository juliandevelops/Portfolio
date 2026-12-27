"use client";

import { Play } from "lucide-react";
import { setConsent, useConsent } from "./consent";

type YouTubeEmbedProps = {
  videoId: string;
  title: string;
};

/**
 * Two-click solution for YouTube embeds: no resources are loaded from Google
 * until explicit consent has been given. Only clicking the placeholder
 * establishes a connection to YouTube.
 */
export default function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  const consent = useConsent();

  if (consent === "all") {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConsent("all")}
      aria-label={`Load ${title}. This establishes a connection to YouTube.`}
      className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3 bg-[var(--surface-subtle)] px-6 text-center transition-colors hover:bg-[var(--surface-color)]"
    >
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-color)]/10 text-[var(--accent-color)] transition-transform duration-200 group-hover:scale-105">
        <Play className="ml-0.5 h-5 w-5 fill-current" />
      </span>
      <span className="text-base font-semibold text-[var(--headline-color)]">
        {title}
      </span>
      <span className="max-w-md text-xs leading-relaxed text-[var(--muted-text)]">
        Playback establishes a connection to YouTube (Google, USA) and transmits
        your IP address. Details in the Privacy Policy.
      </span>
    </button>
  );
}
