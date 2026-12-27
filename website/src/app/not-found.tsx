import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-[1160px] items-center justify-center px-5 py-16 sm:px-8">
      <div className="w-full max-w-lg rounded-xl bg-[var(--surface-subtle)] p-8 text-center sm:p-10">
        <p className="text-sm font-medium text-[var(--accent-color)]">404</p>
        <h1 className="mt-2 text-3xl font-semibold text-[var(--headline-color)]">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-color)]">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-color)] px-4 py-2.5 text-sm font-semibold text-[#141414] transition-colors hover:bg-[var(--accent-hover)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to home</span>
        </Link>
      </div>
    </main>
  );
}
