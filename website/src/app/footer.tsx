import Link from "next/link";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import Glyph from "@/components/Glyph";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-[var(--surface-border)] bg-[var(--background)]">
      <div className="mx-auto max-w-[1160px] px-5 pb-10 pt-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[15px] font-medium text-[var(--headline-color)] transition-colors hover:text-[var(--accent-color)]"
            >
              <Glyph className="h-6 w-6 shrink-0" variant="primary" />
              <span>juliandevelops</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--text-color)]">
              building secure software — privacy-first software, projects and
              writing by juliandevelops.
            </p>
            <p className="mt-4 text-xs text-[var(--muted-text)]">
              © 2026 Julian Schumacher. All rights reserved.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="mb-3 text-xs font-semibold text-[var(--headline-color)]">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/work"
                    className="text-[var(--text-color)] transition-colors hover:text-[var(--headline-color)]"
                  >
                    Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-[var(--text-color)] transition-colors hover:text-[var(--headline-color)]"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog?tag=learnings"
                    className="text-[var(--text-color)] transition-colors hover:text-[var(--headline-color)]"
                  >
                    Learnings
                  </Link>
                </li>
                <li>
                  <Link
                    href="/status"
                    className="text-[var(--text-color)] transition-colors hover:text-[var(--headline-color)]"
                  >
                    Website status
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold text-[var(--headline-color)]">
                Legal &amp; Trust
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/legal/privacy"
                    className="text-[var(--text-color)] transition-colors hover:text-[var(--headline-color)]"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/legal/imprint"
                    className="text-[var(--text-color)] transition-colors hover:text-[var(--headline-color)]"
                  >
                    Imprint
                  </Link>
                </li>
                <li className="[&_button]:cursor-pointer [&_button]:text-left [&_button]:text-[var(--text-color)] [&_button]:transition-colors [&_button]:hover:text-[var(--accent-color)]">
                  <CookieSettingsButton />
                </li>
                <li>
                  <Link
                    href="/.well-known/security.txt"
                    className="font-mono text-[13px] text-[var(--text-color)] transition-colors hover:text-[var(--accent-color)]"
                  >
                    security.txt
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="mb-3 text-xs font-semibold text-[var(--headline-color)]">
                Connect
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/contact"
                    className="text-[var(--text-color)] transition-colors hover:text-[var(--headline-color)]"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/support"
                    className="text-[var(--text-color)] transition-colors hover:text-[var(--headline-color)]"
                  >
                    Support
                  </Link>
                </li>
                <li>
                  <Link
                    href="mailto:support@juliandevelops.com?subject=Support Request [via Website]&body=[Support request triggered by website footer]"
                    className="text-[var(--text-color)] transition-colors hover:text-[var(--headline-color)]"
                  >
                    Support request
                  </Link>
                </li>
                <li>
                  <Link
                    href="/.well-known/pgp-key.txt"
                    className="font-mono text-[13px] text-[var(--text-color)] transition-colors hover:text-[var(--accent-color)]"
                  >
                    pgp-key.txt
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-1.5 border-t border-[var(--surface-border)] pt-6 text-xs text-[var(--muted-text)] sm:flex-row sm:items-center sm:justify-between">
          <p>This site is still evolving. Thanks for stopping by.</p>
          <p>Generative AI was used to assist in the creation of this website.</p>
        </div>
      </div>

      {/* Oversized cropped background wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto max-w-[1280px] select-none overflow-hidden px-4"
      >
        <svg
          viewBox="0 0 1200 135"
          className="-mb-3 block h-auto w-full sm:-mb-5"
          preserveAspectRatio="xMidYMax meet"
        >
          <defs>
            <pattern
              id="footer-dot-matrix"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.45" fill="#F5F5F2" fillOpacity="0.11" />
            </pattern>
          </defs>
          <text
            x="50%"
            y="122"
            textAnchor="middle"
            fill="url(#footer-dot-matrix)"
            fontFamily="var(--font-mono), ui-monospace, monospace"
            fontSize="132"
            fontWeight="700"
            letterSpacing="-4"
          >
            juliandevelops
          </text>
        </svg>
      </div>
    </footer>
  );
}
