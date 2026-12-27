"use client";

import Link from "next/link";
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  Check,
  KeyRound,
  Lock,
  Smartphone,
  Unlock,
} from "lucide-react";
import { useRef, useState } from "react";
import type { SerializedProject } from "@/lib/projects";

const WAYPOINTS = [
  { id: "protecto", label: "Protecto Pass" },
  { id: "platforms", label: "Platforms" },
  { id: "apps", label: "Mobile apps" },
  { id: "standards", label: "Standards" },
] as const;

/* Precomputed rounded SVG coordinates so SSR and client hydration match exactly */
const RADIAL_TICKS = Array.from({ length: 12 }).map((_, i) => {
  const angle = (i * 30 * Math.PI) / 180;
  return {
    index: i,
    quadrant: Math.floor(i / 3),
    x1: Number((60 + Math.cos(angle) * 42).toFixed(2)),
    y1: Number((60 + Math.sin(angle) * 42).toFixed(2)),
    x2: Number((60 + Math.cos(angle) * 52).toFixed(2)),
    y2: Number((60 + Math.sin(angle) * 52).toFixed(2)),
  };
});

/* ---------------- Panel 1: Protecto Pass (from projects.json) ---------------- */

const PROTECTO_FEATURES = [
  {
    id: "passwords",
    label: "Passwords & Keys",
    meta: "Included in Protecto Pass feature list",
    summary: "Securely store your passwords and keys",
  },
  {
    id: "encryption",
    label: "Encryption",
    meta: "Multiple storage & encryption options",
    summary: "Use different encryption algorithms and store in different ways",
  },
  {
    id: "files",
    label: "Files & Media",
    meta: "Beyond plain text credentials",
    summary: "Encrypt pictures and confidential documents",
  },
  {
    id: "organization",
    label: "Organization",
    meta: "Sync & database separation",
    summary: "Organize with folders, multiple databases, and device sync",
  },
] as const;

function VaultArtifact() {
  const [stageIdx, setStageIdx] = useState(0);
  const [locked, setLocked] = useState(true);
  const activeStage = PROTECTO_FEATURES[stageIdx];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 pb-4">
        <span className="text-sm font-medium text-[var(--headline-color)]">
          Protecto Pass features
        </span>
        <button
          type="button"
          onClick={() => setLocked((prev) => !prev)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
            locked
              ? "border-[var(--accent-border)] bg-[var(--accent-color)]/10 text-[var(--accent-color)]"
              : "border-[var(--surface-border-strong)] bg-[var(--background)] text-[var(--headline-color)]"
          }`}
        >
          {locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
          <span>{locked ? "Protected view" : "Feature summary"}</span>
        </button>
      </div>

      <div className="my-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {PROTECTO_FEATURES.map((stage, idx) => {
          const active = idx === stageIdx;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`cursor-pointer rounded-lg px-3 py-3 text-left text-xs font-semibold transition-colors ${
                active
                  ? "bg-[var(--accent-color)]/[0.14] text-[var(--accent-color)]"
                  : "bg-[var(--background)] text-[var(--headline-color)] hover:bg-[var(--surface-color)]"
              }`}
            >
              {stage.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-lg bg-[var(--background)] p-4">
        <div className="flex items-center justify-between text-xs text-[var(--muted-text)]">
          <span className="inline-flex items-center gap-1.5">
            <KeyRound className="h-3.5 w-3.5 text-[var(--accent-color)]" />
            <span>{activeStage.label}</span>
          </span>
          <span>{locked ? "Hidden" : "Details"}</span>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <m.p
            key={`${activeStage.id}-${locked}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="mt-2.5 text-sm text-[var(--headline-color)]"
          >
            {locked ? "••••••••••••••••••••••••••••••" : activeStage.summary}
          </m.p>
        </AnimatePresence>
        <p className="mt-2.5 text-xs text-[var(--muted-text)]">
          {activeStage.meta} · Swift and SwiftUI (iOS and macOS planned)
        </p>
      </div>
    </div>
  );
}

/* ---------------- Panel 2: Real Platform Explorer (from projects.json) ---------------- */

const PLATFORM_TABS = ["iOS", "Android", "macOS", "Web"] as const;
type PlatformTab = (typeof PLATFORM_TABS)[number];

function matchesPlatform(project: SerializedProject, tab: PlatformTab): boolean {
  if (tab === "Web") {
    return (
      project.projectType === "websites" ||
      project.typeImplemented.includes("Web") ||
      project.typeGoal.includes("Web")
    );
  }
  return (
    project.platformsReady.includes(tab) || project.platformsGoal.includes(tab)
  );
}

function isReadyOnPlatform(project: SerializedProject, tab: PlatformTab): boolean {
  if (tab === "Web") {
    return (
      project.projectType === "websites" ||
      project.typeImplemented.includes("Web")
    );
  }
  return project.platformsReady.includes(tab);
}

function PlatformExplorerArtifact({ projects }: { projects: SerializedProject[] }) {
  const [platform, setPlatform] = useState<PlatformTab>("iOS");

  const matched = projects
    .filter((p) => matchesPlatform(p, platform))
    .map((p) => ({
      project: p,
      ready: isReadyOnPlatform(p, platform),
    }))
    .sort(
      (a, b) =>
        Number(b.ready) - Number(a.ready) ||
        a.project.name.localeCompare(b.project.name)
    );

  const readyCount = matched.filter((m) => m.ready).length;
  const visible = matched.slice(0, 5);

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--headline-color)]">
          <Smartphone className="h-4 w-4 text-[var(--accent-color)]" />
          <span>Projects by platform</span>
        </span>

        <div className="inline-flex rounded-md bg-[var(--background)] p-0.5 text-xs">
          {PLATFORM_TABS.map((key) => {
            const active = key === platform;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPlatform(key)}
                className={`relative cursor-pointer rounded px-2.5 py-1 transition-colors ${
                  active
                    ? "text-[#141414]"
                    : "text-[var(--muted-text)] hover:text-[var(--headline-color)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="showcase-platform-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded bg-[var(--accent-color)]"
                  />
                )}
                <span className="relative z-10 font-medium">{key}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs text-[var(--muted-text)]">
          {platform}: {readyCount} ready, {matched.length} total in archive
        </p>
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={platform}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-2"
          >
            {visible.map(({ project, ready }, i) => (
              <m.div
                key={project.identifier}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.045, duration: 0.2 }}
              >
                <Link
                  href={`/work/projects/${project.identifier}`}
                  className="flex items-center justify-between gap-3 rounded-lg bg-[var(--background)] px-3.5 py-2.5 transition-colors hover:bg-[var(--surface-color)]"
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5 text-[13.5px] text-[var(--headline-color)]">
                    <span className="truncate font-medium">{project.name}</span>
                    <span className="hidden truncate text-xs text-[var(--muted-text)] sm:inline">
                      {project.languages
                        .map((l) => (l === "Typescript" ? "TypeScript" : l))
                        .join(", ")}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 text-xs ${
                      ready ? "text-[var(--accent-color)]" : "text-[var(--muted-text)]"
                    }`}
                  >
                    {ready ? "Ready" : "Planned"}
                  </span>
                </Link>
              </m.div>
            ))}
          </m.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-[var(--muted-text)]">
        <span>Loaded from projects.json</span>
        <Link
          href="/work"
          className="text-[var(--headline-color)] transition-colors hover:text-[var(--accent-color)]"
        >
          View all {matched.length}
        </Link>
      </div>
    </div>
  );
}

/* ---------------- Panel 3: Mobile App Craft (Habrix UI Demo) ---------------- */

const INITIAL_HABITS = [
  { id: "track", label: "Track daily habit", done: true },
  { id: "category", label: "Organize by category", done: true },
  { id: "stats", label: "Review progress stats", done: false },
];

function LocalAppArtifact() {
  const [habits, setHabits] = useState(INITIAL_HABITS);
  const doneCount = habits.filter((h) => h.done).length;
  const pct = Math.round((doneCount / habits.length) * 100);

  const toggle = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h))
    );
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)] p-5 sm:p-6">
      <div className="flex items-center justify-between pb-4">
        <span className="text-sm font-medium text-[var(--headline-color)]">
          Habrix interactive demo
        </span>
        <m.span
          key={doneCount}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 24 }}
          className="text-xs font-medium tabular-nums text-[var(--accent-color)]"
        >
          {doneCount} of {habits.length} done
        </m.span>
      </div>

      <div className="space-y-2.5">
        {habits.map((habit) => (
          <button
            key={habit.id}
            type="button"
            onClick={() => toggle(habit.id)}
            className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3.5 py-3 text-left transition-colors ${
              habit.done
                ? "bg-[var(--accent-color)]/[0.08]"
                : "bg-[var(--background)] hover:bg-[var(--surface-color)]"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-[14px]">
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded border transition-colors ${
                  habit.done
                    ? "border-[var(--accent-color)] bg-[var(--accent-color)] text-[#141414]"
                    : "border-[var(--surface-border-strong)]"
                }`}
              >
                {habit.done && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
              </span>
              <span
                className={
                  habit.done
                    ? "text-[var(--headline-color)]"
                    : "text-[var(--text-color)]"
                }
              >
                {habit.label}
              </span>
            </span>
            <span className="text-xs text-[var(--muted-text)]">
              {habit.done ? "Done" : "Tap"}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--muted-text)]">Sample completion</span>
          <span className="tabular-nums text-[var(--headline-color)]">{pct}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--background)]">
          <m.div
            animate={{ scaleX: pct / 100 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            style={{ transformOrigin: "0% 50%" }}
            className="h-full w-full bg-[var(--accent-color)]"
          />
        </div>
        <p className="text-xs text-[var(--muted-text)]">
          Interactive UI demo — no data is sent or stored.
        </p>
      </div>
    </div>
  );
}

/* ---------------- Panel 4: Split-Flap & Radial Dial ---------------- */

const STANDARDS = [
  {
    id: "wkd",
    quadrant: 0,
    label: "OpenPGP WKD",
    code: "WKD-PGP",
    detail: "openpgp.juliandevelops.com",
    isMonoDetail: true,
  },
  {
    id: "security",
    quadrant: 1,
    label: "security.txt",
    code: "SEC-TXT",
    detail: "/.well-known/security.txt",
    isMonoDetail: true,
  },
  {
    id: "trackers",
    quadrant: 2,
    label: "No tracking",
    code: "NO-TRK",
    detail: "No tracking cookies or ad analytics",
    isMonoDetail: false,
  },
  {
    id: "consent",
    quadrant: 3,
    label: "Opt-in consent",
    code: "OPT-IN",
    detail: "Optional embeds wait for explicit consent",
    isMonoDetail: false,
  },
] as const;

function StandardsArtifact() {
  const [selectedId, setSelectedId] = useState<(typeof STANDARDS)[number]["id"]>("wkd");
  const current = STANDARDS.find((s) => s.id === selectedId) ?? STANDARDS[0];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 pb-4">
        <span className="text-sm font-medium text-[var(--headline-color)]">
          Website standards
        </span>
        <span className="text-xs text-[var(--muted-text)]">4 implemented</span>
      </div>

      <div className="my-3 flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            {RADIAL_TICKS.map((tick) => {
              const isHighlighted = tick.quadrant === current.quadrant;
              return (
                <line
                  key={tick.index}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke="#E6A23C"
                  strokeOpacity={isHighlighted ? 1 : 0.25}
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="transition-[stroke-opacity] duration-200"
                />
              );
            })}
          </svg>
          <span className="absolute text-sm font-semibold tabular-nums text-[var(--headline-color)]">
            4/4
          </span>
        </div>

        <div className="w-full min-w-0 flex-1 space-y-2.5" style={{ perspective: "600px" }}>
          <div className="flex flex-wrap gap-1">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={current.id}
                initial={{ rotateX: -75, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: 75, opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-1"
              >
                {current.code.split("").map((ch, i) => (
                  <span
                    key={`${ch}-${i}`}
                    className="relative inline-flex h-10 w-8 items-center justify-center rounded bg-[var(--background)] font-mono text-base font-semibold text-[var(--accent-color)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[#141414]/90"
                    />
                    {ch}
                  </span>
                ))}
              </m.div>
            </AnimatePresence>
          </div>
          <p className="text-sm font-semibold text-[var(--headline-color)]">
            {current.label}
          </p>
          <p
            className={`truncate text-xs text-[var(--muted-text)] ${
              current.isMonoDetail ? "font-mono" : ""
            }`}
          >
            {current.detail}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STANDARDS.map((item) => {
          const active = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[var(--accent-color)]/[0.14] text-[var(--accent-color)]"
                  : "bg-[var(--background)] text-[var(--muted-text)] hover:text-[var(--headline-color)]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Main Pinned Showcase Component ---------------- */

export default function PinnedShowcase({
  projects,
}: {
  projects: SerializedProject[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 32,
    restDelta: 0.001,
  });

  const clamped = useTransform(smooth, (v) => Math.max(0, Math.min(1, v)));
  const bandX = useTransform(clamped, [0, 1], ["0%", "-300%"]);
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(clamped, "change", (latest) => {
    const idx = Math.min(3, Math.max(0, Math.round(latest * 3)));
    setActiveIndex(idx);
  });

  const jumpToPanel = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const startY = rect.top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetTop = startY + (idx / 3) * scrollable;
    const isFineDesktop =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isFineDesktop) {
      window.dispatchEvent(
        new CustomEvent("lenis-scroll-to", { detail: { top: targetTop } })
      );
    } else {
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  };

  const panels = [
    {
      id: "protecto",
      title: "Protecto Pass",
      body: "A password safe in development for storing passwords, keys, and confidential documents — with different encryption algorithms, folders, multiple databases, and device sync.",
      href: "/work/projects/protecto_pass",
      cta: "Inspect Protecto Pass",
      render: () => <VaultArtifact />,
    },
    {
      id: "platforms",
      title: "Built across platforms",
      body: "Developing mobile and desktop applications with Swift, SwiftUI, Flutter, Dart, and Kotlin — alongside reusable packages, plugins like Native Encryption, and CLI tools.",
      href: "/work",
      cta: "Browse project archive",
      render: () => <PlatformExplorerArtifact projects={projects} />,
    },
    {
      id: "apps",
      title: "Privacy-first mobile apps",
      body: "Apps such as Habrix and Financer are built to be straightforward while sending no data to the internet and accessing only what you enter yourself.",
      href: "/work/projects/habrix",
      cta: "Inspect Habrix",
      render: () => <LocalAppArtifact />,
    },
    {
      id: "standards",
      title: "Website standards",
      body: "OpenPGP Web Key Directory (WKD) discovery, security.txt, and explicit opt-in consent before loading optional analytics or embeds.",
      href: "/legal/privacy",
      cta: "Read Privacy Policy",
      render: () => <StandardsArtifact />,
    },
  ];

  return (
    <section id="showcase" className="relative">
      {!prefersReduced && (
        <div ref={trackRef} className="relative hidden h-[340vh] lg:block">
          <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] flex-col justify-between overflow-hidden bg-[#141414]">
            <div className="mx-auto flex w-full max-w-[1160px] items-center justify-between px-8 pt-8">
              <p className="text-sm font-medium text-[var(--muted-text)]">
                Interactive overview
              </p>
              <span className="text-xs tabular-nums text-[var(--muted-text)]">
                {activeIndex + 1} of 4
              </span>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <m.div
                style={{ x: bandX }}
                className="flex h-full w-full will-change-transform"
              >
                {panels.map((panel) => (
                  <div
                    key={panel.id}
                    className="flex h-full w-full min-w-full shrink-0 items-center"
                  >
                    <div className="mx-auto grid w-full max-w-[1160px] items-center gap-12 px-8 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-[1.15] text-[var(--headline-color)]">
                          {panel.title}
                        </h2>
                        <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--text-color)]">
                          {panel.body}
                        </p>
                        <Link
                          href={panel.href}
                          className="group mt-6 inline-flex items-center gap-1 text-sm font-medium text-[var(--headline-color)] transition-colors hover:text-[var(--accent-color)]"
                        >
                          <span>{panel.cta}</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                      <div className="lg:col-span-7">{panel.render()}</div>
                    </div>
                  </div>
                ))}
              </m.div>
            </div>

            <div className="mx-auto w-full max-w-[1160px] px-8 pb-8">
              <div className="relative pt-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1000 24"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 top-3.5 h-5 w-full"
                >
                  <path
                    d="M 0 12 Q 166 2, 333 12 T 666 12 T 1000 12"
                    stroke="rgba(238,240,243,0.14)"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <m.path
                    d="M 0 12 Q 166 2, 333 12 T 666 12 T 1000 12"
                    stroke="#E6A23C"
                    strokeWidth="2"
                    fill="none"
                    style={{ pathLength: clamped }}
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  {WAYPOINTS.map((wp, idx) => {
                    const active = idx === activeIndex;
                    const passed = idx <= activeIndex;
                    return (
                      <button
                        key={wp.id}
                        type="button"
                        onClick={() => jumpToPanel(idx)}
                        className="group flex cursor-pointer flex-col items-center gap-2 focus:outline-none"
                      >
                        <span
                          className={`h-3 w-3 rounded-full border-2 transition-transform duration-200 ${
                            active
                              ? "scale-125 border-[var(--accent-color)] bg-[var(--accent-color)]"
                              : passed
                                ? "border-[var(--accent-color)] bg-[#141414]"
                                : "border-[var(--surface-border-strong)] bg-[#141414] group-hover:border-[var(--accent-color)]"
                          }`}
                        />
                        <span
                          className={`text-xs font-medium transition-colors ${
                            active
                              ? "text-[var(--accent-color)]"
                              : "text-[var(--muted-text)] group-hover:text-[var(--headline-color)]"
                          }`}
                        >
                          {wp.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        className={`mx-auto max-w-[1160px] px-5 py-20 sm:px-8 sm:py-28 ${
          prefersReduced ? "block" : "block lg:hidden"
        }`}
      >
        <h2 className="mb-8 text-2xl font-semibold text-[var(--headline-color)] sm:text-3xl">
          Projects and website standards
        </h2>

        <div className="space-y-12">
          {panels.map((panel) => (
            <div
              key={panel.id}
              className="grid gap-6 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-5">
                <h3 className="text-xl font-semibold text-[var(--headline-color)]">
                  {panel.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--text-color)]">
                  {panel.body}
                </p>
                <Link
                  href={panel.href}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-color)] hover:text-[var(--accent-hover)]"
                >
                  <span>{panel.cta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="md:col-span-7">{panel.render()}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
