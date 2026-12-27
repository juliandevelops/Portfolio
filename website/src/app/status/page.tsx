import Link from "next/link";
import { ArrowUpRight, Server } from "lucide-react";

export const metadata = {
  title: "juliandevelops — Website Status",
  description: "Current status of the juliandevelops website",
  keywords: [
    "Website Status",
    "juliandevelops Website Status",
    "Website Maintenance",
    "Website Updates",
    "Website Information",
    "Site Status",
    "Website Construction",
    "Website Development Status",
  ],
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

export default function StatusPage() {
  return (
    <main className="mx-auto max-w-[1160px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
      <div className="mb-10">
        <h1 className="text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold text-[var(--headline-color)]">
          Website Status
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[var(--text-color)]">
          This website is still under construction. Some features may not work as
          intended on every device or browser. If you encounter any issues,
          please feel free to{" "}
          <Link
            href="/contact"
            className="text-[var(--headline-color)] underline decoration-[var(--accent-color)]/60 underline-offset-3 hover:text-[var(--accent-color)]"
          >
            contact me
          </Link>
          . The most recent state of development can be found on{" "}
          <Link
            href="https://github.com/juliandevelops/website"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[var(--headline-color)] underline decoration-[var(--accent-color)]/60 underline-offset-3 hover:text-[var(--accent-color)]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          .
        </p>
      </div>

      <div className="max-w-2xl rounded-xl bg-[var(--surface-subtle)] p-6">
        <div className="flex items-center gap-3">
          <Server className="h-5 w-5 text-[var(--accent-color)]" />
          <h2 className="text-lg font-semibold text-[var(--headline-color)]">
            System Status
          </h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-color)]">
          Currently no system is self-hosted, so no status information is
          available.
        </p>
      </div>
    </main>
  );
}
