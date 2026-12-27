"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import Glyph from "@/components/Glyph";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const openPalette = () => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--surface-border)] bg-[#141414]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          aria-label="juliandevelops — home"
          className="inline-flex items-center gap-2 font-mono text-[15px] font-medium text-[var(--headline-color)] transition-colors hover:text-[var(--accent-color)]"
        >
          <Glyph className="h-6 w-6 shrink-0" variant="primary" />
          <span className="whitespace-nowrap">juliandevelops</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
                  active
                    ? "text-[var(--headline-color)]"
                    : "text-[var(--muted-text)] hover:text-[var(--headline-color)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-md bg-[var(--surface-color)]"
                  />
                )}
                {active && (
                  <m.span
                    layoutId="nav-active-dot"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute bottom-0.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[var(--accent-color)]"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="hidden cursor-pointer items-center gap-2 rounded-md border border-[var(--surface-border)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--muted-text)] transition-colors hover:border-[var(--surface-border-strong)] hover:text-[var(--headline-color)] sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Jump</span>
            <kbd className="rounded border border-[var(--surface-border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] leading-none text-[var(--text-color)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--surface-border)] bg-[var(--surface-subtle)] text-[var(--text-color)] transition-colors hover:border-[var(--surface-border-strong)] hover:text-[var(--headline-color)] sm:hidden"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-site-menu"
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--surface-border)] bg-[var(--surface-subtle)] text-[var(--headline-color)] transition-colors hover:border-[var(--accent-color)] md:hidden"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <m.nav
            id="mobile-site-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--surface-border)] bg-[#141414]/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex max-w-[1160px] flex-col gap-1 px-5 py-3">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between rounded-md px-3 py-2.5 text-[15px] font-medium transition-colors ${
                      active
                        ? "bg-[var(--surface-color)] text-[var(--headline-color)]"
                        : "text-[var(--text-color)] hover:bg-[var(--surface-subtle)] hover:text-[var(--headline-color)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-color)]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
