import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { getAllBlogPosts } from "@/lib/blog";

export const metadata = {
  title: "juliandevelops — Blog",
  description: "Read my latest blog posts and updates",
  keywords: [
    "Developer Blog",
    "Programming Blog",
    "Blog",
    "Personal Blog",
    "juliandevelops Blog",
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

export default async function Blog({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const activeTag = tag ? tag.toLowerCase() : null;

  const blogEntries = getAllBlogPosts();
  const allTags = Array.from(new Set(blogEntries.flatMap((e) => e.tags)));
  const visibleEntries = activeTag
    ? blogEntries.filter((e) =>
        e.tags.some((t) => t.toLowerCase() === activeTag)
      )
    : blogEntries;

  return (
    <main className="mx-auto max-w-[1160px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
      <div className="mb-10">
        <h1 className="text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold text-[var(--headline-color)]">
          Blog
        </h1>
        <p className="mt-3 max-w-2xl text-[16.5px] leading-relaxed text-[var(--text-color)]">
          Read more about my work, projects, and thoughts on software
          development.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-2">
        <Link
          href="/blog"
          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
            !activeTag
              ? "bg-[var(--accent-color)] text-[#141414]"
              : "bg-[var(--surface-subtle)] text-[var(--text-color)] hover:text-[var(--headline-color)]"
          }`}
        >
          All ({blogEntries.length})
        </Link>
        {allTags.map((t) => {
          const active = activeTag === t.toLowerCase();
          return (
            <Link
              key={t}
              href={`/blog?tag=${encodeURIComponent(t)}`}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[var(--accent-color)] text-[#141414]"
                  : "bg-[var(--surface-subtle)] text-[var(--text-color)] hover:text-[var(--headline-color)]"
              }`}
            >
              {t}
            </Link>
          );
        })}
      </div>

      {visibleEntries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--surface-border-strong)] bg-[var(--surface-subtle)] px-6 py-14 text-center">
          <p className="text-sm text-[var(--muted-text)]">
            No blog entries found{activeTag ? ` for "${tag}"` : ""}.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleEntries.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group grid gap-5 rounded-xl bg-[var(--surface-subtle)] p-6 transition-colors hover:bg-[var(--surface-color)] sm:grid-cols-12 sm:items-start"
            >
              <div className="sm:col-span-5">
                <h2 className="text-xl font-semibold text-[var(--headline-color)] transition-colors group-hover:text-[var(--accent-color)]">
                  {post.title}
                </h2>
                {post.tags.length > 0 && (
                  <p className="mt-1.5 text-xs text-[var(--muted-text)]">
                    {post.tags.join(" · ")}
                  </p>
                )}
              </div>

              <p className="text-[15px] leading-relaxed text-[var(--text-color)] sm:col-span-5">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between gap-3 sm:col-span-2 sm:justify-end">
                <span className="inline-flex items-center gap-1 text-xs text-[var(--muted-text)]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{post.readingTimeMinutes} min read</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted-text)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-color)]" />
              </div>
            </Link>
          ))}
        </div>
      )}

      <p className="mt-8 text-sm text-[var(--muted-text)]">
        Stay tuned for updates!
      </p>
    </main>
  );
}
