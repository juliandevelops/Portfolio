"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/blog";

export default function ScrollSpyToc({
  items,
  label = "On this page",
}: {
  items: TocItem[];
  label?: string;
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-88px 0px -65% 0px",
        threshold: 0.1,
      }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <aside
      aria-label={label}
      className="hidden lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto"
    >
      <p className="mb-3 text-xs font-semibold text-[var(--headline-color)]">
        {label}
      </p>
      <nav>
        <ul className="space-y-1 border-l border-[var(--surface-border)]">
          {items.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`-ml-px block border-l py-1 text-[13px] leading-snug transition-colors ${
                    item.level === 3 ? "pl-6" : "pl-3.5"
                  } ${
                    active
                      ? "border-[var(--accent-color)] font-medium text-[var(--headline-color)]"
                      : "border-transparent text-[var(--muted-text)] hover:border-[var(--surface-border-strong)] hover:text-[var(--headline-color)]"
                  }`}
                >
                  {item.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
