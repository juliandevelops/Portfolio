import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CircleDashed,
  Code2,
  Globe,
  Package,
  Smartphone,
} from "lucide-react";
import {
  getActiveConnectionEntries,
  getAllProjects,
  getProjectBySlug,
} from "@/lib/projects";
import ProjectCarousel from "@/components/projectCarousel";
import SectionHeader from "@/components/ui/SectionHeader";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({
    projectslug: p.identifier,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ projectslug: string }>;
}) {
  const { projectslug } = await params;
  const project = getProjectBySlug(projectslug);
  if (!project) {
    return { title: "Project not found — juliandevelops" };
  }
  return {
    title: `${project.name} — juliandevelops`,
    description: project.description,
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
}

function getConnectionIcon(key: string) {
  if (key === "repo") return Code2;
  if (key === "pubdev") return Package;
  if (key === "appstore" || key === "playstore") return Smartphone;
  return Globe;
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ projectslug: string }>;
}) {
  const { projectslug } = await params;
  const project = getProjectBySlug(projectslug);

  if (!project) {
    notFound();
  }

  const connections = getActiveConnectionEntries(project.connection).filter(
    (entry) =>
      !(
        entry.key === "website" &&
        entry.url.includes("juliandevelops.com/work/projects/")
      )
  );

  const allPlatforms = Array.from(
    new Set([...project.platformsReady, ...project.platformsGoal])
  );
  const allTypes = Array.from(
    new Set([...project.typeImplemented, ...project.typeGoal])
  );

  const statusSummary = [
    project.projectTypeName,
    project.firstVersionReleased ? "Published" : "In development",
    project.activeSupport ? "Active support" : "Support ended",
  ].join(" · ");

  return (
    <main className="mx-auto max-w-[1160px] px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
      <Link
        href="/work"
        className="group mb-8 inline-flex items-center gap-1.5 text-sm text-[var(--muted-text)] transition-colors hover:text-[var(--accent-color)]"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
        <span>All work</span>
      </Link>

      <header className="grid gap-8 border-b border-[var(--surface-border)] pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="mb-3 text-sm text-[var(--muted-text)]">{statusSummary}</p>
          <h1 className="text-[clamp(2.3rem,5vw,3.6rem)] font-semibold leading-[1.08] text-[var(--headline-color)]">
            {project.name}
          </h1>
          <p className="mt-4 max-w-2xl text-[17.5px] leading-relaxed text-[var(--text-color)]">
            {project.description}
          </p>
        </div>

        {connections.length > 0 && (
          <div className="flex flex-wrap gap-2.5 lg:col-span-4 lg:justify-end">
            {connections.map((entry, idx) => {
              const Icon = getConnectionIcon(entry.key);
              const isPrimary = idx === 0;
              return (
                <a
                  key={entry.key}
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                    isPrimary
                      ? "bg-[var(--accent-color)] text-[#141414] hover:bg-[var(--accent-hover)]"
                      : "border border-[var(--surface-border-strong)] bg-[var(--surface-subtle)] text-[var(--headline-color)] hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{entry.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                </a>
              );
            })}
          </div>
        )}
      </header>

      {project.screenshots.length > 0 && (
        <section className="mt-12">
          <SectionHeader title="Screenshots" />
          <ProjectCarousel
            props={{ images: project.screenshots, altPrefix: project.name }}
            projectName={project.identifier}
          />
        </section>
      )}

      <section className="mt-14">
        <SectionHeader title="Platform and stack matrix" />

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-[var(--surface-subtle)] p-6">
            <h3 className="text-sm font-semibold text-[var(--headline-color)]">
              Platform readiness
            </h3>
            {allPlatforms.length > 0 ? (
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {allPlatforms.map((platform) => {
                  const ready = project.platformsReady.includes(platform);
                  return (
                    <li
                      key={platform}
                      className={`flex items-center gap-2 text-sm ${
                        ready
                          ? "text-[var(--headline-color)]"
                          : "text-[var(--muted-text)]"
                      }`}
                    >
                      {ready ? (
                        <Check className="h-4 w-4 shrink-0 text-[var(--accent-color)]" />
                      ) : (
                        <CircleDashed className="h-4 w-4 shrink-0 text-[var(--muted-text)]" />
                      )}
                      <span className="truncate">{platform}</span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-[var(--muted-text)]">
                Platform targets not specified.
              </p>
            )}
            <p className="mt-5 text-xs text-[var(--muted-text)]">
              Check mark = Ready · Dashed circle = Planned target
            </p>
          </div>

          <div className="space-y-6 rounded-xl bg-[var(--surface-subtle)] p-6">
            <div>
              <h3 className="text-sm font-semibold text-[var(--headline-color)]">
                Form factors
              </h3>
              <p className="mt-2 text-sm text-[var(--text-color)]">
                {allTypes.length > 0 ? allTypes.join(" · ") : "Not specified"}
              </p>
            </div>

            {(project.languages.length > 0 || project.frameworks.length > 0) && (
              <div>
                <h3 className="text-sm font-semibold text-[var(--headline-color)]">
                  Languages and frameworks
                </h3>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                  {project.languages.map((lang) => {
                    const normalized = lang === "Typescript" ? "TypeScript" : lang;
                    return (
                      <Link
                        key={lang}
                        href={`/work?lang=${encodeURIComponent(normalized)}`}
                        className="text-[var(--accent-color)] underline decoration-[var(--accent-color)]/40 underline-offset-3 hover:text-[var(--accent-hover)]"
                      >
                        {normalized}
                      </Link>
                    );
                  })}
                  {project.frameworks.map((fw) => (
                    <span key={fw} className="text-[var(--headline-color)]">
                      {fw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {project.features.length > 0 && (
        <section className="mt-14">
          <SectionHeader title="Key features" />
          <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {project.features.map((feature, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-[15.5px] leading-relaxed text-[var(--text-color)]"
              >
                <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-color)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
