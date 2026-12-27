import getProjects from "@/data/mapping";
import { featuredProjects } from "@/data/content";
import type Project from "@/objects/project";
import type ProjectType from "@/objects/project_type";

export type ProjectConnectionMap = {
  repo: string | null;
  playstore: string | null;
  appstore: string | null;
  microsoftstore: string | null;
  website: string | null;
  fdroid: string | null;
  pubdev: string | null;
};

export type SerializedProject = {
  projectType: string;
  projectTypeName: string;
  identifier: string;
  typeImplemented: string[];
  typeGoal: string[];
  platformsReady: string[];
  platformsGoal: string[];
  languages: string[];
  frameworks: string[];
  name: string;
  description: string;
  features: string[];
  connection: ProjectConnectionMap;
  screenshots: string[];
  firstVersionReleased: boolean;
  activeSupport: boolean;
};

export type SerializedProjectType = {
  identifier: string;
  name: string;
  count: number;
};

export type CountEntry = {
  name: string;
  count: number;
};

export type ProjectStats = {
  totalProjects: number;
  totalCategories: number;
  activeCategories: number;
  activeProjects: number;
  publishedProjects: number;
  languages: CountEntry[];
  frameworks: CountEntry[];
  platforms: CountEntry[];
};

function serializeProject(
  project: Project,
  typeNameMap: Map<string, string>
): SerializedProject {
  return {
    projectType: project.projectType,
    projectTypeName: typeNameMap.get(project.projectType) ?? project.projectType,
    identifier: project.identifier,
    typeImplemented: [...(project.typeImplemented ?? [])],
    typeGoal: [...(project.typeGoal ?? [])],
    platformsReady: [...(project.platformsReady ?? [])],
    platformsGoal: [...(project.platformsGoal ?? [])],
    languages: [...(project.languages ?? [])],
    frameworks: [...(project.frameworks ?? [])],
    name: project.name,
    description: project.description,
    features: [...(project.features ?? [])],
    connection: {
      repo: project.connection?.repo ?? null,
      playstore: project.connection?.playstore ?? null,
      appstore: project.connection?.appstore ?? null,
      microsoftstore: project.connection?.microsoftstore ?? null,
      website: project.connection?.website ?? null,
      fdroid: project.connection?.fdroid ?? null,
      pubdev: project.connection?.pubdev ?? null,
    },
    screenshots: [...(project.screenshots ?? [])],
    firstVersionReleased: Boolean(project.firstVersionReleased),
    activeSupport: Boolean(project.activeSupport),
  };
}

export function getAllProjects(): SerializedProject[] {
  const [rawProjects, rawTypes] = getProjects() as [Project[], ProjectType[]];
  const typeNameMap = new Map(rawTypes.map((t) => [t.identifier, t.name]));
  return rawProjects.map((p) => serializeProject(p, typeNameMap));
}

export function getProjectTypes(): SerializedProjectType[] {
  const [rawProjects, rawTypes] = getProjects() as [Project[], ProjectType[]];
  const counts = new Map<string, number>();
  for (const project of rawProjects) {
    counts.set(project.projectType, (counts.get(project.projectType) ?? 0) + 1);
  }
  return rawTypes.map((t) => ({
    identifier: t.identifier,
    name: t.name,
    count: counts.get(t.identifier) ?? 0,
  }));
}

export function getFeaturedProjects(): SerializedProject[] {
  const all = getAllProjects();
  return featuredProjects
    .map((id) => all.find((p) => p.identifier === id))
    .filter((p): p is SerializedProject => p !== undefined);
}

export function getProjectBySlug(slug: string): SerializedProject | undefined {
  const target = slug.toLowerCase();
  return getAllProjects().find((p) => p.identifier.toLowerCase() === target);
}

export function getActiveConnectionEntries(
  connection: ProjectConnectionMap
): { key: string; label: string; url: string }[] {
  const ordered: { key: keyof ProjectConnectionMap; label: string }[] = [
    { key: "website", label: "Website" },
    { key: "repo", label: "Repository" },
    { key: "appstore", label: "App Store" },
    { key: "playstore", label: "Play Store" },
    { key: "microsoftstore", label: "Microsoft Store" },
    { key: "fdroid", label: "F-Droid" },
    { key: "pubdev", label: "Pub.dev" },
  ];
  return ordered
    .filter((entry) => {
      const value = connection[entry.key];
      return typeof value === "string" && value.length > 0;
    })
    .map((entry) => ({
      key: entry.key,
      label: entry.label,
      url: connection[entry.key] as string,
    }));
}

function sortedCounts(map: Map<string, number>): CountEntry[] {
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getProjectStats(): ProjectStats {
  const projects = getAllProjects();
  const types = getProjectTypes();
  const languages = new Map<string, number>();
  const frameworks = new Map<string, number>();
  const platforms = new Map<string, number>();

  for (const p of projects) {
    for (const lang of p.languages) {
      const normalized = lang === "Typescript" ? "TypeScript" : lang;
      languages.set(normalized, (languages.get(normalized) ?? 0) + 1);
    }
    for (const fw of p.frameworks) {
      frameworks.set(fw, (frameworks.get(fw) ?? 0) + 1);
    }
    const platformSet = new Set(
      p.platformsReady.length > 0 ? p.platformsReady : p.platformsGoal
    );
    for (const plat of platformSet) {
      platforms.set(plat, (platforms.get(plat) ?? 0) + 1);
    }
  }

  return {
    totalProjects: projects.length,
    totalCategories: types.length,
    activeCategories: types.filter((t) => t.count > 0).length,
    activeProjects: projects.filter((p) => p.activeSupport).length,
    publishedProjects: projects.filter((p) => p.firstVersionReleased).length,
    languages: sortedCounts(languages),
    frameworks: sortedCounts(frameworks),
    platforms: sortedCounts(platforms),
  };
}
