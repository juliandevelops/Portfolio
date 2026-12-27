"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Globe,
  Package,
  Smartphone,
  X,
} from "lucide-react";
import type { SerializedProject, SerializedProjectType } from "@/lib/projects";

type WorkArchiveClientProps = {
  projects: SerializedProject[];
  types: SerializedProjectType[];
};

const STATUS_FILTERS = [
  { id: "all", label: "All status" },
  { id: "active", label: "Active support" },
  { id: "published", label: "Published" },
] as const;

function normalizeLang(lang: string): string {
  return lang === "Typescript" ? "TypeScript" : lang;
}

export default function WorkArchiveClient({
  projects,
  types,
}: WorkArchiveClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeType = searchParams.get("type") ?? "all";
  const activeLang = searchParams.get("lang") ?? "all";
  const activeStatus = searchParams.get("status") ?? "all";

  const languages = Array.from(
    new Set(projects.flatMap((p) => p.languages.map((l) => normalizeLang(l))))
  ).sort((a, b) => a.localeCompare(b));

  const updateFilter = (next: { type?: string; lang?: string; status?: string }) => {
    const params = new URLSearchParams(searchParams.toString());
    const merged = {
      type: next.type ?? activeType,
      lang: next.lang ?? activeLang,
      status: next.status ?? activeStatus,
    };

    if (merged.type === "all") params.delete("type");
    else params.set("type", merged.type);

    if (merged.lang === "all") params.delete("lang");
    else params.set("lang", merged.lang);

    if (merged.status === "all") params.delete("status");
    else params.set("status", merged.status);

    const qs = params.toString();
    router.replace(qs ? `/work?${qs}` : "/work", { scroll: false });
  };

  const resetFilters = () => {
    router.replace("/work", { scroll: false });
  };

  const filteredProjects = projects.filter((project) => {
    if (activeType !== "all" && project.projectType !== activeType) {
      return false;
    }
    if (
      activeLang !== "all" &&
      !project.languages.some(
        (l) => normalizeLang(l).toLowerCase() === activeLang.toLowerCase()
      )
    ) {
      return false;
    }
    if (activeStatus === "active" && !project.activeSupport) return false;
    if (activeStatus === "published" && !project.firstVersionReleased) return false;
    return true;
  });

  const hasFilters =
    activeType !== "all" || activeLang !== "all" || activeStatus !== "all";

  return (
    <div className="space-y-8">
      <div className="space-y-4 rounded-xl bg-[var(--surface-subtle)] p-4 sm:p-5">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter by project type"
        >
          {[
            { identifier: "all", name: "All", count: projects.length },
            ...types,
          ].map((t) => {
            const active = activeType === t.identifier;
            return (
              <button
                key={t.identifier}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => updateFilter({ type: t.identifier })}
                className={`relative cursor-pointer rounded-md px-3 py-1.5 text-[13.5px] font-medium transition-colors ${
                  active
                    ? "text-[#141414]"
                    : "text-[var(--text-color)] hover:text-[var(--headline-color)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="work-type-pill"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    className="absolute inset-0 rounded-md bg-[var(--accent-color)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{t.name}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      active ? "text-[#141414]/70" : "text-[var(--muted-text)]"
                    }`}
                  >
                    {t.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 pt-1 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-[var(--muted-text)]">Language:</span>
            <button
              type="button"
              onClick={() => updateFilter({ lang: "all" })}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs transition-colors ${
                activeLang === "all"
                  ? "bg-[var(--accent-color)]/15 font-medium text-[var(--accent-color)]"
                  : "text-[var(--muted-text)] hover:text-[var(--headline-color)]"
              }`}
            >
              All
            </button>
            {languages.map((lang) => {
              const active = activeLang.toLowerCase() === lang.toLowerCase();
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => updateFilter({ lang })}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs transition-colors ${
                    active
                      ? "bg-[var(--accent-color)]/15 font-medium text-[var(--accent-color)]"
                      : "text-[var(--muted-text)] hover:text-[var(--headline-color)]"
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-md bg-[var(--background)] p-0.5">
              {STATUS_FILTERS.map((sf) => {
                const active = activeStatus === sf.id;
                return (
                  <button
                    key={sf.id}
                    type="button"
                    onClick={() => updateFilter({ status: sf.id })}
                    className={`cursor-pointer rounded px-2.5 py-1 text-xs transition-colors ${
                      active
                        ? "bg-[var(--surface-elevated)] font-medium text-[var(--headline-color)]"
                        : "text-[var(--muted-text)] hover:text-[var(--headline-color)]"
                    }`}
                  >
                    {sf.label}
                  </button>
                );
              })}
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs text-[var(--muted-text)] transition-colors hover:text-[var(--accent-color)]"
              >
                <X className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <p className="text-xs text-[var(--muted-text)]">
        Showing{" "}
        <span className="font-medium text-[var(--headline-color)]">
          {filteredProjects.length}
        </span>{" "}
        of {projects.length} projects
      </p>

      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--surface-border-strong)] bg-[var(--surface-subtle)] px-6 py-16 text-center">
          <FolderGit2 className="h-6 w-6 text-[var(--muted-text)]" />
          <p className="text-[15px] font-semibold text-[var(--headline-color)]">
            No projects match the current filter.
          </p>
          <p className="text-sm text-[var(--muted-text)]">
            Try switching category, language, or status — stay tuned for more.
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 cursor-pointer rounded-md border border-[var(--accent-border)] bg-[var(--accent-color)]/10 px-3.5 py-1.5 text-xs font-medium text-[var(--accent-color)] transition-colors hover:bg-[var(--accent-color)]/20"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <m.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const platforms =
                project.platformsReady.length > 0
                  ? project.platformsReady
                  : project.platformsGoal;
              const statusText = project.activeSupport
                ? "Active"
                : project.firstVersionReleased
                  ? "Published"
                  : "In development";
              const metaLine = [
                ...project.languages.map(normalizeLang),
                ...platforms.slice(0, 3),
              ].join(" · ");

              return (
                <m.div
                  key={project.identifier}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <div className="group flex h-full flex-col justify-between rounded-xl bg-[var(--surface-subtle)] p-5 transition-colors hover:bg-[var(--surface-color)]">
                    <div>
                      <p className="text-xs text-[var(--muted-text)]">
                        {project.projectTypeName} · {statusText}
                      </p>

                      <Link
                        href={`/work/projects/${project.identifier}`}
                        className="mt-2.5 block focus:outline-none"
                      >
                        <h3 className="text-lg font-semibold text-[var(--headline-color)] transition-colors group-hover:text-[var(--accent-color)]">
                          {project.name}
                        </h3>
                        <p className="mt-1.5 line-clamp-3 text-[14px] leading-relaxed text-[var(--text-color)]">
                          {project.description}
                        </p>
                      </Link>
                    </div>

                    <div className="mt-5 space-y-3">
                      {metaLine && (
                        <p className="truncate text-xs text-[var(--muted-text)]">
                          {metaLine}
                        </p>
                      )}

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {project.connection.repo && (
                            <a
                              href={project.connection.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.name} repository`}
                              title="Repository"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[var(--background)] text-[var(--muted-text)] transition-colors hover:text-[var(--accent-color)]"
                            >
                              <Code2 className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.connection.appstore && (
                            <a
                              href={project.connection.appstore}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.name} on App Store`}
                              title="App Store"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[var(--background)] text-[var(--muted-text)] transition-colors hover:text-[var(--accent-color)]"
                            >
                              <Smartphone className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.connection.pubdev && (
                            <a
                              href={project.connection.pubdev}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.name} on pub.dev`}
                              title="pub.dev"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[var(--background)] text-[var(--muted-text)] transition-colors hover:text-[var(--accent-color)]"
                            >
                              <Package className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.connection.website &&
                            !project.connection.website.includes(
                              "juliandevelops.com/work/projects/"
                            ) && (
                              <a
                                href={project.connection.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.name} website`}
                                title="Website"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[var(--background)] text-[var(--muted-text)] transition-colors hover:text-[var(--accent-color)]"
                              >
                                <Globe className="h-3.5 w-3.5" />
                              </a>
                            )}
                          {project.connection.playstore && (
                            <a
                              href={project.connection.playstore}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.name} on Play Store`}
                              title="Play Store"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[var(--background)] text-[var(--muted-text)] transition-colors hover:text-[var(--accent-color)]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>

                        <Link
                          href={`/work/projects/${project.identifier}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--headline-color)] transition-colors hover:text-[var(--accent-color)]"
                        >
                          <span>Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </m.div>
              );
            })}
          </AnimatePresence>
        </m.div>
      )}
    </div>
  );
}
