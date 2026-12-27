export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-live="polite"
      className="mx-auto max-w-[1160px] px-5 pb-12 pt-16 sm:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="h-7 w-56 animate-pulse rounded-full bg-[var(--surface-color)]" />
          <div className="h-14 w-3/4 animate-pulse rounded-lg bg-[var(--surface-color)]" />
          <div className="h-5 w-full max-w-lg animate-pulse rounded bg-[var(--surface-subtle)]" />
          <div className="h-5 w-2/3 animate-pulse rounded bg-[var(--surface-subtle)]" />
        </div>
        <div className="h-80 animate-pulse rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)] lg:col-span-5" />
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        <div className="h-44 animate-pulse rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)]" />
        <div className="h-44 animate-pulse rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)]" />
        <div className="h-44 animate-pulse rounded-xl border border-[var(--surface-border)] bg-[var(--surface-subtle)]" />
      </div>
    </main>
  );
}
