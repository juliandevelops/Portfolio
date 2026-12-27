import Link from "next/link";
import { ArrowUpRight, LifeBuoy, Mail } from "lucide-react";
import CopyButton from "@/components/ui/CopyButton";

export const metadata = {
  title: "juliandevelops — Support",
  description: "Get support for my projects and more",
  keywords: [
    "Developer Support",
    "Programming Support",
    "Support",
    "Personal Support",
    "juliandevelops Support",
    "App Support",
    "Service Support",
  ],
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function Support() {
  return (
    <main className="mx-auto max-w-[1160px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
      <div className="mb-10">
        <h1 className="text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold text-[var(--headline-color)]">
          Support
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[var(--text-color)]">
          If you need support, you can reach out directly via{" "}
          <Link
            href="mailto:support@julianschumacher.dev?subject=Support Request"
            className="text-[var(--headline-color)] underline decoration-[var(--accent-color)]/60 underline-offset-3 hover:text-[var(--accent-color)]"
          >
            email
          </Link>
          .
        </p>
      </div>

      <div className="grid max-w-3xl gap-5 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-xl bg-[var(--surface-subtle)] p-6">
          <div>
            <Mail className="h-5 w-5 text-[var(--accent-color)]" />
            <h2 className="mt-4 text-lg font-semibold text-[var(--headline-color)]">
              Email Support
            </h2>
            <p className="mt-2 text-sm text-[var(--text-color)]">
              support@julianschumacher.dev
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href="mailto:support@julianschumacher.dev?subject=Support Request"
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-color)] px-3.5 py-1.5 text-xs font-semibold text-[#141414] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>Write email</span>
            </a>
            <CopyButton
              value="support@julianschumacher.dev"
              label="Copy"
              toastMessage="Copied support@julianschumacher.dev"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl bg-[var(--surface-subtle)] p-6">
          <div>
            <LifeBuoy className="h-5 w-5 text-[var(--accent-color)]" />
            <h2 className="mt-4 text-lg font-semibold text-[var(--headline-color)]">
              GitHub Issues
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-color)]">
              For information regarding current issues, problems, and projects,
              please first refer to GitHub and the respective project&rsquo;s
              repository.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href="https://github.com/juliandevelops"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--surface-border-strong)] bg-[var(--background)] px-3 py-1.5 text-xs font-medium text-[var(--headline-color)] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs text-[var(--text-color)] transition-colors hover:text-[var(--headline-color)]"
            >
              <span>Browse projects</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
