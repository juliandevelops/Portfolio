import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects, getProjectTypes } from "@/lib/projects";
import WorkArchiveClient from "@/components/work/WorkArchiveClient";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata = {
  title: "juliandevelops — Work",
  description:
    "All projects, apps, plugins, packages, and command line tools by juliandevelops.",
};

export default function WorkPage() {
  const projects = getAllProjects();
  const types = getProjectTypes();

  return (
    <main className="mx-auto max-w-[1160px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
      <div className="mb-10">
        <h1 className="text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold text-[var(--headline-color)]">
          Work
        </h1>
        <p className="mt-3 max-w-2xl text-[16.5px] leading-relaxed text-[var(--text-color)]">
          All my projects, apps, packages, and tools — archived and filterable by
          type, language, and status.
        </p>
        <p className="mt-2 text-sm text-[var(--muted-text)]">
          Note: My current focus is on more complex projects coming soon, so most
          current projects are on hold for a while.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-48 animate-pulse rounded-xl bg-[var(--surface-subtle)]"
              />
            ))}
          </div>
        }
      >
        <WorkArchiveClient projects={projects} types={types} />
      </Suspense>

      <section className="mt-20">
        <SectionHeader
          title="Contributions"
          description="Currently no completed contributions to third-party open source projects. You can find my own repositories on GitHub."
          actionHref="https://github.com/juliandevelops"
          actionLabel="Open GitHub"
        />
        <p className="text-sm text-[var(--text-color)]">
          Looking for a specific repository or package source? Visit{" "}
          <Link
            href="https://github.com/juliandevelops"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[var(--headline-color)] underline decoration-[var(--accent-color)]/60 underline-offset-3 hover:text-[var(--accent-color)]"
          >
            <span>github.com/juliandevelops</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
