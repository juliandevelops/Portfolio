import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { youtubeVideoId } from "@/data/content";
import {
  getAllProjects,
  getFeaturedProjects,
  getProjectStats,
} from "@/lib/projects";
import { getAllBlogPosts } from "@/lib/blog";
import HeroSection from "@/components/home/HeroSection";
import ScrollThread from "@/components/home/ScrollThread";
import FeaturedWorkBento from "@/components/home/FeaturedWorkBento";
import PinnedShowcase from "@/components/home/PinnedShowcase";
import PrivacyArchitectureDiagram from "@/components/home/PrivacyArchitectureDiagram";
import SectionHeader from "@/components/ui/SectionHeader";
import YouTubeEmbed from "@/components/YouTubeEmbed";

export default function Home() {
  const allProjects = getAllProjects();
  const featured = getFeaturedProjects();
  const stats = getProjectStats();
  const posts = getAllBlogPosts().slice(0, 3);

  return (
    <main>
      <ScrollThread />

      <HeroSection
        totalProjects={stats.totalProjects}
        activeCategories={stats.activeCategories}
        publishedProjects={stats.publishedProjects}
      />

      <FeaturedWorkBento
        projects={featured}
        totalProjects={stats.totalProjects}
      />

      <PinnedShowcase projects={allProjects} />

      <PrivacyArchitectureDiagram />

      {youtubeVideoId && (
        <section className="mx-auto max-w-[1160px] px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeader
            title="Latest video"
            description="Loaded only after explicit consent."
          />
          <div className="relative aspect-video overflow-hidden rounded-xl bg-[var(--surface-subtle)]">
            <YouTubeEmbed videoId={youtubeVideoId} title="Latest YouTube video" />
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="mx-auto max-w-[1160px] px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeader
            title="Latest articles"
            description="Notes on my work, projects, learnings, and thoughts on software development."
            actionHref="/blog"
            actionLabel="All articles"
          />

          <div className="space-y-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group grid gap-4 rounded-xl bg-[var(--surface-subtle)] p-5 transition-colors hover:bg-[var(--surface-color)] sm:grid-cols-12 sm:items-center sm:px-6"
              >
                <div className="sm:col-span-5">
                  <h3 className="text-lg font-semibold text-[var(--headline-color)] transition-colors group-hover:text-[var(--accent-color)]">
                    {post.title}
                  </h3>
                </div>
                <p className="line-clamp-2 text-[14.5px] leading-relaxed text-[var(--text-color)] sm:col-span-5">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between gap-3 sm:col-span-2 sm:justify-end">
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--muted-text)]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{post.readingTimeMinutes} min</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted-text)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-color)]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
