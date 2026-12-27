"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useToast } from "./ToastProvider";

type CopyButtonProps = {
  value?: string;
  fetchUrl?: string;
  label?: string;
  toastMessage?: string;
  className?: string;
  iconOnly?: boolean;
};

export default function CopyButton({
  value,
  fetchUrl,
  label = "Copy",
  toastMessage = "Copied to clipboard",
  className = "",
  iconOnly = false,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopy = async () => {
    try {
      let textToCopy = value ?? "";
      if (fetchUrl) {
        const res = await fetch(fetchUrl);
        if (!res.ok) throw new Error("Fetch failed");
        textToCopy = await res.text();
      }
      if (!textToCopy) return;
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      showToast(toastMessage);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast("Could not copy automatically");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[var(--surface-border)] bg-[var(--surface-color)] text-xs font-medium text-[var(--headline-color)] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] ${
        iconOnly ? "h-8 w-8" : "px-3 py-1.5"
      } ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-color)]" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0" />
      )}
      {!iconOnly && <span>{copied ? "Copied" : label}</span>}
    </button>
  );
}
