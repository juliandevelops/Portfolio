"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useToast } from "@/components/ui/ToastProvider";

export default function CodeCopyEnhancer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const blocks = container.querySelectorAll<HTMLElement>(".code-block");
    const cleanups: (() => void)[] = [];

    blocks.forEach((block) => {
      if (block.querySelector(".jd-copy-code-btn")) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "jd-copy-code-btn absolute right-2 top-1.5 z-10 cursor-pointer rounded border border-[var(--surface-border)] bg-[var(--surface-color)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-text)] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy code block");

      const handleClick = async () => {
        const codeEl = block.querySelector("code");
        const text = codeEl?.innerText ?? "";
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          btn.textContent = "Copied";
          btn.style.color = "#E6A23C";
          showToast("Copied code snippet");
          window.setTimeout(() => {
            btn.textContent = "Copy";
            btn.style.color = "";
          }, 1800);
        } catch {
          showToast("Could not copy automatically");
        }
      };

      btn.addEventListener("click", handleClick);
      block.appendChild(btn);
      cleanups.push(() => {
        btn.removeEventListener("click", handleClick);
        btn.remove();
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [showToast]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
