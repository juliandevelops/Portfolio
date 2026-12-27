import fs from "node:fs";
import path from "node:path";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";
import { blogTags } from "@/data/content";

export type BlogPostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  readingTimeMinutes: number;
  wordCount: number;
};

export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type BlogPostContent = {
  meta: BlogPostMeta;
  html: string;
  toc: TocItem[];
};

const BLOG_DIR = path.join(process.cwd(), "public", "blog");

function stripMarkdown(input: string): string {
  return input
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_~>-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&amp;|&/g, "and")
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function parseMetaFromMarkdown(slug: string, raw: string): BlogPostMeta {
  const lines = raw.split(/\r?\n/);
  const headingLine = lines.find((line) => line.trim().startsWith("# "));
  const title = headingLine
    ? headingLine.replace(/^#\s+/, "").trim()
    : slug.replace(/_/g, " ");

  const bodyLines = lines
    .filter((line) => {
      const trimmed = line.trim();
      return (
        trimmed.length > 0 &&
        !trimmed.startsWith("#") &&
        !trimmed.startsWith("```") &&
        !trimmed.startsWith("|")
      );
    })
    .slice(0, 3);

  const rawExcerpt = stripMarkdown(bodyLines.join(" "));
  const excerpt =
    rawExcerpt.length > 180 ? `${rawExcerpt.slice(0, 177).trimEnd()}...` : rawExcerpt;

  const plainWords = stripMarkdown(raw).split(/\s+/).filter(Boolean);
  const wordCount = plainWords.length;
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));

  const tags = (blogTags as Record<string, string[]>)[slug] ?? [];

  return {
    slug,
    title,
    excerpt,
    tags,
    readingTimeMinutes,
    wordCount,
  };
}

export function getAllBlogPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort((a, b) => a.localeCompare(b));

  return files.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, fileName), "utf8");
    return parseMetaFromMarkdown(slug, raw);
  });
}

async function highlightCodeBlocks(html: string): Promise<string> {
  const codeBlockRegex =
    /<pre><code(?:\s+class="language-([^"]+)")?>([\s\S]*?)<\/code><\/pre>/g;

  const matches = Array.from(html.matchAll(codeBlockRegex));
  if (matches.length === 0) return html;

  let highlighter: {
    codeToHtml: (
      code: string,
      options: { lang: string; theme: string }
    ) => string;
  } | null = null;

  try {
    const shiki = await import("shiki");
    highlighter = await shiki.createHighlighter({
      themes: ["vesper"],
      langs: [
        "zsh",
        "bash",
        "sh",
        "typescript",
        "javascript",
        "json",
        "swift",
        "dart",
        "kotlin",
        "markdown",
        "yaml",
        "css",
        "html",
      ],
    });
  } catch {
    highlighter = null;
  }

  let output = "";
  let cursor = 0;

  for (const match of matches) {
    const [fullMatch, rawLang, encodedCode] = match;
    const start = match.index ?? 0;
    output += html.slice(cursor, start);

    const lang = (rawLang ?? "text").toLowerCase();
    const decodedCode = decodeHtmlEntities(encodedCode);

    if (highlighter) {
      try {
        const supportedLang =
          lang === "shell" ? "bash" : lang === "ts" ? "typescript" : lang;
        const highlighted = highlighter.codeToHtml(decodedCode.replace(/\n$/, ""), {
          lang: supportedLang,
          theme: "vesper",
        });
        output += `<div class="code-block" data-lang="${lang}">${highlighted}</div>`;
        cursor = start + fullMatch.length;
        continue;
      } catch {
        // Fall through to plain pre/code wrapper
      }
    }

    output += `<div class="code-block" data-lang="${lang}">${fullMatch}</div>`;
    cursor = start + fullMatch.length;
  }

  output += html.slice(cursor);
  return output;
}

function injectHeadingIdsAndTables(html: string): {
  html: string;
  toc: TocItem[];
} {
  const toc: TocItem[] = [];
  const usedIds = new Map<string, number>();

  let processed = html.replace(
    /<h([23])>([\s\S]*?)<\/h\1>/g,
    (_, levelStr: string, innerHtml: string) => {
      const level = Number(levelStr) as 2 | 3;
      const plainText = decodeHtmlEntities(innerHtml.replace(/<[^>]+>/g, "")).trim();
      const baseId = slugify(plainText) || `section-${toc.length + 1}`;
      const seen = usedIds.get(baseId) ?? 0;
      usedIds.set(baseId, seen + 1);
      const id = seen === 0 ? baseId : `${baseId}-${seen}`;
      toc.push({ id, text: plainText, level });
      return `<h${level} id="${id}">${innerHtml}</h${level}>`;
    }
  );

  processed = processed.replace(
    /<table>([\s\S]*?)<\/table>/g,
    '<div class="table-wrap"><table>$1</table></div>'
  );

  return { html: processed, toc };
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPostContent | null> {
  if (!/^[a-zA-Z0-9_-]+$/.test(slug)) return null;
  const fullPath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const meta = parseMetaFromMarkdown(slug, raw);

  const rendered = await remark()
    .use(remarkGfm)
    .use(remarkHtml)
    .process(raw);

  const withCode = await highlightCodeBlocks(rendered.toString());
  const { html, toc } = injectHeadingIdsAndTables(withCode);

  return { meta, html, toc };
}
