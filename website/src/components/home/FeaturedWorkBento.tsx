import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { SerializedProject } from "@/lib/projects";
import SectionHeader from "@/components/ui/SectionHeader";

function projectMetaLine(project: SerializedProject): string {
  const status = project.firstVersionReleased
    ? project.activeSupport
      ? "Published, active"
      : "Published"
    : "In development";
  const platforms =
    project.platformsReady.length > 0
      ? project.platformsReady
      : project.platformsGoal.slice(0, 2);
  const parts = [status, ...platforms, ...project.languages];
  return parts.join(" · ");
}

export default function FeaturedWorkBento({
  projects,
  totalProjects,
}: {
  projects: SerializedProject[];
  totalProjects: number;
}) {
  if (projects.length === 0) return null;

  const [lead, ...rest] = projects;

  return (
    <section className="border-y border-[var(--surface-border)] bg-[var(--surface-subtle)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <SectionHeader
          title="Selected work"
          description="A few projects I am focused on from the full archive."
          actionHref="/work"
          actionLabel={`Browse all ${totalProjects} projects`}
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Lead project — larger visual priority */}
          <Link
            href={`/work/projects/${lead.identifier}`}
            className="group flex flex-col justify-between rounded-xl bg-[var(--surface-color)] p-6 transition-colors hover:bg-[var(--surface-elevated)] sm:p-8 lg:col-span-7"
          >
          <div>
            <p className="text-xs text-[var(--accent-color)]">
              {lead.projectTypeName}
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-[var(--headline-color)] transition-colors group-hover:text-[var(--accent-color)] sm:text-3xl">
              {lead.name}
            </h3>
            <p className="mt-2.5 max-w-xl text-[15.5px] leading-relaxed text-[var(--text-color)]">
              {lead.description}
            </p>

            {lead.screenshots.length > 0 && (
              <div className="mt-6 overflow-hidden rounded-lg bg-[var(--background)]">
                <Image
                  src={`/projects/${lead.identifier}/${lead.screenshots[0]}`}
                  alt={`${lead.name} preview`}
                  width={840}
                  height={460}
                  className="h-52 w-full object-cover"
                />
              </div>
            )}

            {lead.features.length > 0 && (
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {lead.features.slice(0, 4).map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-[14px] leading-snug text-[var(--muted-text)]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-color)]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs">
            <span className="text-[var(--muted-text)]">
              {projectMetaLine(lead)}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-[var(--headline-color)] transition-colors group-hover:text-[var(--accent-color)]">
              <span>Inspect</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>

        {/* Secondary stacked projects */}
        <div className="grid gap-5 lg:col-span-5">
          {rest.map((project) => (
            <Link
              key={project.identifier}
              href={`/work/projects/${project.identifier}`}
              className="group flex flex-col justify-between rounded-xl bg-[var(--surface-color)] p-6 transition-colors hover:bg-[var(--surface-elevated)]"
            >
              <div>
                <p className="text-xs text-[var(--muted-text)]">
                  {project.projectTypeName}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[var(--headline-color)] transition-colors group-hover:text-[var(--accent-color)]">
                  {project.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-[var(--text-color)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 text-xs">
                <span className="truncate text-[var(--muted-text)]">
                  {projectMetaLine(project)}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted-text)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-color)]" />
              </div>
            </Link>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
