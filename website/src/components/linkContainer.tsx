import Link from "next/link";

export default function LinkContainer({
  name,
  description,
  href,
}: {
  name: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      key={name}
      href={href}
      className="group block rounded-xl bg-[var(--surface-subtle)] p-6 transition-colors hover:bg-[var(--surface-color)]"
    >
      <h4 className="m-0 text-lg font-semibold text-[var(--headline-color)] transition-colors group-hover:text-[var(--accent-color)]">
        {name}
      </h4>
      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-color)]">
        {description}
      </p>
    </Link>
  );
}
