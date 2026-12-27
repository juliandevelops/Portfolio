import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import CopyButton from "@/components/ui/CopyButton";

export default function HeroConsoleCard() {
  return (
    <div className="rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-subtle)] p-6 sm:p-7">
      <div className="flex items-center gap-5">
        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#0f0f0f] sm:h-28 sm:w-28">
          <Image
            src="/me.png"
            alt="Portrait of Julian Schumacher"
            width={224}
            height={224}
            priority
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <p className="text-xl font-semibold text-[var(--headline-color)]">
            Julian Schumacher
          </p>
          <p className="mt-0.5 font-mono text-xs text-[var(--accent-color)]">
            @juliandevelops
          </p>
          <p className="mt-2 text-sm text-[var(--text-color)]">
            Cyber Security student · DHBW Stuttgart
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted-text)]">
            Stuttgart, Germany
          </p>
        </div>
      </div>

      <dl className="mt-6 space-y-3.5 border-t border-[var(--surface-border)] pt-5 text-sm">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="shrink-0 text-xs text-[var(--muted-text)]">Focus</dt>
          <dd className="text-right text-[13.5px] text-[var(--headline-color)]">
            Privacy-first mobile &amp; desktop apps
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="shrink-0 text-xs text-[var(--muted-text)]">
            OpenPGP WKD
          </dt>
          <dd className="truncate font-mono text-xs text-[var(--headline-color)]">
            openpgp.juliandevelops.com
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="shrink-0 text-xs text-[var(--muted-text)]">
            Security
          </dt>
          <dd>
            <Link
              href="/.well-known/security.txt"
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--headline-color)] transition-colors hover:text-[var(--accent-color)]"
            >
              <span>/.well-known/security.txt</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </Link>
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="shrink-0 text-xs text-[var(--muted-text)]">
            Keyoxide
          </dt>
          <dd>
            <Link
              href="https://keyoxide.org/aspe:keyoxide.org:EWZ2NFD5U4SBPC76FOFJSNGRWM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 truncate font-mono text-xs text-[var(--headline-color)] transition-colors hover:text-[var(--accent-color)]"
            >
              <span className="truncate">EWZ2NFD5…NGRWM</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </Link>
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="shrink-0 text-xs text-[var(--muted-text)]">
            Tracking
          </dt>
          <dd className="text-[13.5px] text-[var(--headline-color)]">None</dd>
        </div>
      </dl>

      <div className="mt-6 grid grid-cols-2 gap-2.5">
        <CopyButton
          value="contact@juliandevelops.com"
          label="Copy email"
          toastMessage="Copied contact@juliandevelops.com"
          className="w-full py-2.5"
        />
        <CopyButton
          fetchUrl="/.well-known/pgp-key.txt"
          label="Copy PGP key"
          toastMessage="Copied OpenPGP public key"
          className="w-full py-2.5"
        />
      </div>
    </div>
  );
}
