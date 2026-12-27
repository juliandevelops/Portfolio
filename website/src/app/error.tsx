"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-[1160px] items-center justify-center px-5 py-16 sm:px-8">
      <div className="w-full max-w-lg rounded-xl bg-[var(--surface-subtle)] p-8 sm:p-10">
        <h1 className="text-2xl font-semibold text-[var(--headline-color)]">
          Something went wrong
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-color)]">
          Please try again. If the problem persists, reach out to me directly.
        </p>
        {error.message && (
          <p className="mt-4 rounded-lg bg-[var(--background)] px-3 py-2 font-mono text-xs text-[var(--muted-text)]">
            {error.message}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer rounded-lg bg-[var(--accent-color)] px-4 py-2.5 text-sm font-semibold text-[#141414] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Try again
          </button>
          <Link
            href="/contact"
            className="rounded-lg border border-[var(--surface-border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--headline-color)] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
