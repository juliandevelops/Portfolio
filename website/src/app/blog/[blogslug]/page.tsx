import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, FileText } from "lucide-react";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ScrollSpyToc from "@/components/blog/ScrollSpyToc";
import CodeCopyEnhancer from "@/components/blog/CodeCopyEnhancer";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({
    blogslug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ blogslug: string }>;
}) {
  const { blogslug } = await params;
  const post = await getBlogPostBySlug(blogslug);
  if (!post) {
    return { title: "Article not found — juliandevelops" };
  }
  return {
    title: `${post.meta.title} — juliandevelops`,
    description: post.meta.excerpt,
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

export default async function BlogPage({
  params,
}: {
  params: Promise<{ blogslug: string }>;
}) {
  const { blogslug } = await params;
  const post = await getBlogPostBySlug(blogslug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <ReadingProgress />
      <main className="mx-auto max-w-[1160px] px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
        <Link
          href="/blog"
          className="group mb-8 inline-flex items-center gap-1.5 text-sm text-[var(--muted-text)] transition-colors hover:text-[var(--accent-color)]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>All articles</span>
        </Link>

        <div className="mb-8 flex flex-wrap items-center gap-3 text-xs text-[var(--muted-text)]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[var(--accent-color)]" />
            <span>{post.meta.readingTimeMinutes} min read</span>
          </span>
          <span className="opacity-30">·</span>
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5" />
            <span>{post.meta.wordCount} words</span>
          </span>
          {post.meta.tags.length > 0 && (
            <>
              <span className="opacity-30">·</span>
              <span>
                {post.meta.tags.map((t, i) => (
                  <span key={t}>
                    {i > 0 && " · "}
                    <Link
                      href={`/blog?tag=${encodeURIComponent(t)}`}
                      className="text-[var(--text-color)] transition-colors hover:text-[var(--accent-color)]"
                    >
                      {t}
                    </Link>
                  </span>
                ))}
              </span>
            </>
          )}
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,68ch)_240px] lg:items-start lg:justify-between">
          <article className="min-w-0">
            <CodeCopyEnhancer>
              <div
                className="prose-jd"
                dangerouslySetInnerHTML={{ __html: post.html }}
              />
            </CodeCopyEnhancer>

            {post.meta.tags.length > 0 && (
              <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-[var(--surface-border)] pt-6 text-xs text-[var(--muted-text)]">
                <span>Tags:</span>
                {post.meta.tags.map((t) => (
                  <Link
                    key={t}
                    href={`/blog?tag=${encodeURIComponent(t)}`}
                    className="text-[var(--headline-color)] transition-colors hover:text-[var(--accent-color)]"
                  >
                    {t}
                  </Link>
                ))}
              </div>
            )}
          </article>

          {post.toc.length > 0 && (
            <ScrollSpyToc items={post.toc} label="In this article" />
          )}
        </div>
      </main>
    </>
  );
}
