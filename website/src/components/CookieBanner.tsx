"use client";

import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { setConsent, useConsent } from "./consent";

export default function CookieBanner() {
  const consent = useConsent();

  return (
    <AnimatePresence>
      {consent === null && (
        <m.div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie and consent notice"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-[780px] rounded-xl border border-[var(--surface-border-strong)] bg-[#18171A]/95 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-md sm:bottom-5 sm:p-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-color)]" />
              <p className="text-[13.5px] leading-relaxed text-[var(--text-color)]">
                This website does not use tracking cookies. We only load optional
                content (e.g. embedded YouTube videos) and statistics after you
                consent. Details in the{" "}
                <Link
                  href="/legal/privacy"
                  className="text-[var(--headline-color)] underline decoration-[var(--accent-color)]/60 underline-offset-2 hover:text-[var(--accent-color)]"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
            {/* Equal visual weight for accepting and rejecting per TDDDG */}
            <div className="flex shrink-0 items-center gap-2 sm:justify-end">
              <button
                type="button"
                onClick={() => setConsent("essential")}
                className="cursor-pointer rounded-md border border-[var(--surface-border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2 text-[13px] font-semibold text-[var(--headline-color)] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
              >
                Essential only
              </button>
              <button
                type="button"
                onClick={() => setConsent("all")}
                className="cursor-pointer rounded-md border border-[var(--surface-border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2 text-[13px] font-semibold text-[var(--headline-color)] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
              >
                Accept all
              </button>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
