"use client";

import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Copy,
  Cookie,
  ExternalLink,
  FileText,
  FolderGit2,
  KeyRound,
  Mail,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SerializedProject } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { resetConsent } from "./consent";
import { useToast } from "./ui/ToastProvider";

type CommandPaletteProps = {
  projects: SerializedProject[];
  posts: BlogPostMeta[];
};

type PaletteItem = {
  id: string;
  group: "Pages" | "Projects" | "Writing" | "Actions";
  title: string;
  subtitle: string;
  keywords: string;
  icon: "page" | "project" | "post" | "mail" | "key" | "external" | "cookie" | "shield";
  action: () => void | Promise<void>;
};

const ICON_MAP = {
  page: FileText,
  project: FolderGit2,
  post: BookOpen,
  mail: Mail,
  key: KeyRound,
  external: ExternalLink,
  cookie: Cookie,
  shield: ShieldCheck,
};

export default function CommandPalette({ projects, posts }: CommandPaletteProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const closeAnd = (fn: () => void | Promise<void>) => () => {
      setOpen(false);
      setQuery("");
      setSelectedIndex(0);
      return fn();
    };

    const pageItems: PaletteItem[] = [
      {
        id: "page-home",
        group: "Pages",
        title: "Home",
        subtitle: "Overview, featured work, and recent writing",
        keywords: "home index overview main",
        icon: "page",
        action: closeAnd(() => router.push("/")),
      },
      {
        id: "page-work",
        group: "Pages",
        title: "Work Archive",
        subtitle: `Filter all ${projects.length} projects, apps, packages & tools`,
        keywords: "work projects apps packages cli portfolio archive",
        icon: "project",
        action: closeAnd(() => router.push("/work")),
      },
      {
        id: "page-blog",
        group: "Pages",
        title: "Blog & Notes",
        subtitle: "Technical writing, learnings, and opinions",
        keywords: "blog writing articles learnings posts",
        icon: "post",
        action: closeAnd(() => router.push("/blog")),
      },
      {
        id: "page-contact",
        group: "Pages",
        title: "Contact",
        subtitle: "Email, OpenPGP verification, messaging & socials",
        keywords: "contact email socials github threema linkedin",
        icon: "mail",
        action: closeAnd(() => router.push("/contact")),
      },
      {
        id: "page-support",
        group: "Pages",
        title: "Support",
        subtitle: "Issue tracking & app support links",
        keywords: "support help issues",
        icon: "page",
        action: closeAnd(() => router.push("/support")),
      },
      {
        id: "page-status",
        group: "Pages",
        title: "Website Status",
        subtitle: "Build and self-hosting status",
        keywords: "status uptime system",
        icon: "page",
        action: closeAnd(() => router.push("/status")),
      },
      {
        id: "page-privacy",
        group: "Pages",
        title: "Privacy Policy",
        subtitle: "GDPR disclosures (Art. 13 GDPR)",
        keywords: "privacy gdpr dsgvo data protection legal",
        icon: "shield",
        action: closeAnd(() => router.push("/legal/privacy")),
      },
      {
        id: "page-imprint",
        group: "Pages",
        title: "Imprint",
        subtitle: "Legal notice pursuant to § 5 DDG",
        keywords: "imprint impressum legal ddg",
        icon: "shield",
        action: closeAnd(() => router.push("/legal/imprint")),
      },
    ];

    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `project-${project.identifier}`,
      group: "Projects",
      title: project.name,
      subtitle: `${project.projectTypeName} · ${project.languages.join(", ") || "Software"}`,
      keywords: [
        project.name,
        project.identifier,
        project.projectTypeName,
        project.description,
        ...project.languages,
        ...project.frameworks,
        ...project.platformsReady,
      ].join(" "),
      icon: "project",
      action: closeAnd(() => router.push(`/work/projects/${project.identifier}`)),
    }));

    const postItems: PaletteItem[] = posts.map((post) => ({
      id: `post-${post.slug}`,
      group: "Writing",
      title: post.title,
      subtitle: `${post.readingTimeMinutes} min read${
        post.tags.length > 0 ? ` · ${post.tags.join(", ")}` : ""
      }`,
      keywords: `${post.title} ${post.excerpt} ${post.tags.join(" ")}`,
      icon: "post",
      action: closeAnd(() => router.push(`/blog/${post.slug}`)),
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "action-copy-email",
        group: "Actions",
        title: "Copy contact email",
        subtitle: "contact@juliandevelops.com",
        keywords: "copy email mail contact address",
        icon: "mail",
        action: closeAnd(async () => {
          await navigator.clipboard.writeText("contact@juliandevelops.com");
          showToast("Copied contact@juliandevelops.com");
        }),
      },
      {
        id: "action-copy-pgp-wkd",
        group: "Actions",
        title: "Copy OpenPGP WKD host",
        subtitle: "openpgp.juliandevelops.com",
        keywords: "copy pgp openpgp wkd key fingerprint",
        icon: "key",
        action: closeAnd(async () => {
          await navigator.clipboard.writeText("openpgp.juliandevelops.com");
          showToast("Copied openpgp.juliandevelops.com");
        }),
      },
      {
        id: "action-copy-pgp-key",
        group: "Actions",
        title: "Copy OpenPGP public key",
        subtitle: "Fetch from /.well-known/pgp-key.txt",
        keywords: "copy pgp public key block security",
        icon: "key",
        action: closeAnd(async () => {
          try {
            const res = await fetch("/.well-known/pgp-key.txt");
            if (!res.ok) throw new Error("Failed");
            const key = await res.text();
            await navigator.clipboard.writeText(key);
            showToast("Copied OpenPGP public key");
          } catch {
            showToast("Could not load PGP key");
          }
        }),
      },
      {
        id: "action-security-txt",
        group: "Actions",
        title: "View security.txt",
        subtitle: "/.well-known/security.txt",
        keywords: "security vulnerability disclosure policy",
        icon: "shield",
        action: closeAnd(() => {
          window.open("/.well-known/security.txt", "_blank", "noopener,noreferrer");
        }),
      },
      {
        id: "action-github",
        group: "Actions",
        title: "Open GitHub profile",
        subtitle: "github.com/juliandevelops",
        keywords: "github git repos open source external",
        icon: "external",
        action: closeAnd(() => {
          window.open(
            "https://github.com/juliandevelops",
            "_blank",
            "noopener,noreferrer"
          );
        }),
      },
      {
        id: "action-cookies",
        group: "Actions",
        title: "Open cookie settings",
        subtitle: "Reset or update consent preference",
        keywords: "cookie consent privacy settings banner",
        icon: "cookie",
        action: closeAnd(() => {
          resetConsent();
          showToast("Consent settings opened");
        }),
      },
    ];

    return [...actionItems, ...pageItems, ...projectItems, ...postItems];
  }, [projects, posts, router, showToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const clampedIndex = Math.min(selectedIndex, Math.max(filtered.length - 1, 0));

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handleCustomOpen = () => {
      setOpen(true);
    };

    window.addEventListener("keydown", handleGlobalKey);
    window.addEventListener("open-command-palette", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleGlobalKey);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent("lenis-stop"));
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.dispatchEvent(new CustomEvent("lenis-start"));
    };
  }, [open]);

  const grouped = useMemo(() => {
    const order: PaletteItem["group"][] = ["Pages", "Projects", "Writing", "Actions"];
    const result: { group: PaletteItem["group"]; items: { item: PaletteItem; flatIndex: number }[] }[] = [];
    let flatIndex = 0;

    for (const group of order) {
      const groupMatches = filtered.filter((item) => item.group === group);
      if (groupMatches.length === 0) continue;
      result.push({
        group,
        items: groupMatches.map((item) => ({ item, flatIndex: flatIndex++ })),
      });
    }

    return result;
  }, [filtered]);

  const flatOrdered = useMemo(
    () => grouped.flatMap((g) => g.items.map((x) => x.item)),
    [grouped]
  );

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        flatOrdered.length === 0 ? 0 : (prev + 1) % flatOrdered.length
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        flatOrdered.length === 0
          ? 0
          : (prev - 1 + flatOrdered.length) % flatOrdered.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = flatOrdered[clampedIndex];
      if (target) void target.action();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <m.button
            type="button"
            aria-label="Close command palette"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 cursor-default bg-black/70 backdrop-blur-sm"
          />

          <m.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-[var(--surface-border-strong)] bg-[var(--surface-subtle)] shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--surface-border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent-color)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a project, article, page, or action..."
                className="w-full bg-transparent text-[15px] text-[var(--headline-color)] placeholder:text-[var(--muted-text)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded border border-[var(--surface-border)] text-[var(--muted-text)] transition-colors hover:border-[var(--surface-border-strong)] hover:text-[var(--headline-color)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="max-h-[55vh] overflow-y-auto p-2"
            >
              {grouped.length === 0 ? (
                <div className="flex flex-col items-center gap-2 py-10 text-center">
                  <Code2 className="h-5 w-5 text-[var(--muted-text)]" />
                  <p className="text-xs text-[var(--muted-text)]">
                    No matches for &ldquo;{query}&rdquo;
                  </p>
                </div>
              ) : (
                grouped.map((section) => (
                  <div key={section.group} className="mb-3 last:mb-0">
                    <p className="px-2.5 pb-1.5 pt-1 text-[11px] font-medium text-[var(--muted-text)]">
                      {section.group}
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {section.items.map(({ item, flatIndex }) => {
                        const Icon = ICON_MAP[item.icon];
                        const isSelected = flatIndex === clampedIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(flatIndex)}
                            onClick={() => void item.action()}
                            className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors ${
                              isSelected
                                ? "bg-[var(--surface-elevated)] text-[var(--headline-color)]"
                                : "text-[var(--text-color)] hover:bg-[var(--surface-color)]"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${
                                  isSelected
                                    ? "border-[var(--accent-border)] bg-[var(--accent-color)]/10 text-[var(--accent-color)]"
                                    : "border-[var(--surface-border)] bg-[var(--background)] text-[var(--muted-text)]"
                                }`}
                              >
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[14px] font-medium text-[var(--headline-color)]">
                                  {item.title}
                                </p>
                                <p className="truncate text-xs text-[var(--muted-text)]">
                                  {item.subtitle}
                                </p>
                              </div>
                            </div>
                            {isSelected && (
                              <span className="shrink-0 text-[var(--accent-color)]">
                                {item.group === "Actions" ? (
                                  <Copy className="h-3.5 w-3.5" />
                                ) : (
                                  <ArrowRight className="h-3.5 w-3.5" />
                                )}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--surface-border)] bg-[var(--background)] px-4 py-2 text-[11px] text-[var(--muted-text)]">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="rounded border border-[var(--surface-border)] px-1 py-0.5 font-mono text-[var(--text-color)]">
                    ↑↓
                  </kbd>{" "}
                  navigate
                </span>
                <span>
                  <kbd className="rounded border border-[var(--surface-border)] px-1 py-0.5 font-mono text-[var(--text-color)]">
                    ↵
                  </kbd>{" "}
                  select
                </span>
                <span>
                  <kbd className="rounded border border-[var(--surface-border)] px-1 py-0.5 font-mono text-[var(--text-color)]">
                    esc
                  </kbd>{" "}
                  close
                </span>
              </div>
              <span className="hidden sm:inline">Local search index</span>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
