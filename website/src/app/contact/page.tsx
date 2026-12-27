import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  GitBranch,
  Globe,
  KeyRound,
  Mail,
  ShieldCheck,
} from "lucide-react";
import CopyButton from "@/components/ui/CopyButton";
import SectionHeader from "@/components/ui/SectionHeader";
import Magnetic from "@/components/ui/Magnetic";

export const metadata = {
  title: "juliandevelops — Contact",
  description: "Get in touch with juliandevelops",
  keywords: [
    "Developer Contact",
    "Programming Contact",
    "Contact",
    "Personal Contact",
    "juliandevelops Contact",
    "Get in Touch",
    "Contact Developer",
    "Developer Socials",
  ],
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

type ContactLinkItem = {
  label: string;
  handle: string;
  href: string;
  icon?: string;
  fallbackIcon?: "git" | "globe";
  alt: string;
  note?: string;
};

const WORK_LINKS: ContactLinkItem[] = [
  {
    label: "GitHub",
    handle: "@juliandevelops",
    href: "https://github.com/juliandevelops",
    icon: "/socials/github_icon.svg",
    alt: "GitHub Icon",
  },
  {
    label: "Codeberg",
    handle: "@juliandevelops",
    href: "https://codeberg.org/juliandevelops",
    icon: "/socials/codeberg_icon.svg",
    alt: "Codeberg Icon",
  },
  {
    label: "GitLab",
    handle: "@juliandevelops",
    href: "https://gitlab.com/juliandevelops",
    fallbackIcon: "git",
    alt: "GitLab Icon",
  },
  {
    label: "LinkedIn",
    handle: "Julian Schumacher",
    href: "https://www.linkedin.com/in/julian-schumacher-b6005021a/",
    icon: "/socials/linkedin_icon.png",
    alt: "LinkedIn Icon",
  },
  {
    label: "Keyoxide",
    handle: "EWZ2NFD5U4SBPC76FOFJSNGRWM",
    href: "https://keyoxide.org/aspe:keyoxide.org:EWZ2NFD5U4SBPC76FOFJSNGRWM",
    icon: "/socials/keyoxide_icon.svg",
    alt: "Keyoxide Icon",
    note: "verifies my accounts",
  },
];

const MESSAGING_PRIMARY: ContactLinkItem[] = [
  {
    label: "Threema",
    handle: "23X45F8T",
    href: "https://threema.id/23X45F8T",
    icon: "/socials/threema_icon.svg",
    alt: "Threema Icon",
  },
  {
    label: "WhatsApp Business",
    handle: "@juliandevelops",
    href: "https://wa.me/message/VCSTUGGOCXERC1",
    icon: "/socials/whatsapp_icon.svg",
    alt: "WhatsApp Icon",
  },
];

const MESSAGING_SECONDARY: ContactLinkItem[] = [
  {
    label: "Telegram",
    handle: "@juliandevelops",
    href: "https://t.me/juliandevelops",
    icon: "/socials/telegram_icon.svg",
    alt: "Telegram Icon",
  },
  {
    label: "Discord",
    handle: "juliandevelops",
    href: "https://discord.com/users/1453004724709097513",
    icon: "/socials/discord_icon.svg",
    alt: "Discord Icon",
  },
];

const SOCIAL_LINKS: ContactLinkItem[] = [
  {
    label: "YouTube",
    handle: "@juliandevelops",
    href: "https://www.youtube.com/@juliandevelops",
    icon: "/socials/youtube_icon.png",
    alt: "YouTube Icon",
  },
  {
    label: "X (formerly Twitter)",
    handle: "@julian_develops",
    href: "https://twitter.com/julian_develops",
    icon: "/socials/x_icon.svg",
    alt: "X Icon",
  },
  {
    label: "W Social",
    handle: "@juliandevelops",
    href: "https://wsocial.eu/profile/juliandevelops",
    fallbackIcon: "globe",
    alt: "W Social Icon",
  },
  {
    label: "Bluesky",
    handle: "@juliandevelops",
    href: "https://bsky.app/profile/juliandevelops.bsky.social",
    icon: "/socials/bluesky_icon.svg",
    alt: "Bluesky Icon",
  },
  {
    label: "Mastodon",
    handle: "@juliandevelops@infosec.exchange",
    href: "https://infosec.exchange/@juliandevelops",
    icon: "/socials/mastodon_icon.svg",
    alt: "Mastodon Icon",
  },
  {
    label: "Instagram",
    handle: "@juliandevelops",
    href: "https://www.instagram.com/juliandevelops/",
    icon: "/socials/instagram_icon.svg",
    alt: "Instagram Icon",
  },
  {
    label: "Threads",
    handle: "@juliandevelops",
    href: "https://www.threads.com/@juliandevelops",
    icon: "/socials/threads_icon.svg",
    alt: "Threads Icon",
  },
  {
    label: "TikTok",
    handle: "@juliandevelops",
    href: "https://www.tiktok.com/@juliandevelops",
    icon: "/socials/tiktok_icon.png",
    alt: "TikTok Icon",
  },
  {
    label: "Patreon",
    handle: "@juliandevelops",
    href: "https://www.patreon.com/juliandevelops",
    icon: "/socials/patreon_icon.svg",
    alt: "Patreon Icon",
  },
];

function ContactTile({ item }: { item: ContactLinkItem }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full items-center justify-between gap-3 rounded-xl bg-[var(--surface-subtle)] p-4 transition-colors hover:bg-[var(--surface-color)]"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--background)] p-1.5 text-[var(--accent-color)]">
          {item.icon ? (
            <Image
              src={item.icon}
              alt={item.alt}
              width={20}
              height={20}
              className="h-5 w-5 object-contain"
            />
          ) : item.fallbackIcon === "git" ? (
            <GitBranch className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Globe className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--headline-color)] transition-colors group-hover:text-[var(--accent-color)]">
            {item.label}
            {item.note && (
              <span className="ml-1.5 text-xs font-normal text-[var(--muted-text)]">
                ({item.note})
              </span>
            )}
          </p>
          <p className="truncate text-xs text-[var(--muted-text)]">
            {item.handle}
          </p>
        </div>
      </div>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted-text)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-color)]" />
    </a>
  );
}

export default function Contact() {
  return (
    <main className="mx-auto max-w-[1160px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
      <div className="mb-10">
        <h1 className="text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold text-[var(--headline-color)]">
          Contact
        </h1>
        <p className="mt-3 max-w-2xl text-[16.5px] leading-relaxed text-[var(--text-color)]">
          In case of any questions, requests, or other concerns, please
          don&rsquo;t hesitate to reach out. Most of the time, a simple email
          will get you the fastest response — include as many details as
          possible so I can help best.
        </p>
      </div>

      <div className="mb-14 grid overflow-hidden rounded-xl bg-[var(--surface-subtle)] md:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-7">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-color)]">
              <Mail className="h-3.5 w-3.5" />
              <span>Preferred</span>
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[var(--headline-color)] sm:text-3xl">
              contact@juliandevelops.com
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-color)]">
              Fastest way to reach me for questions, requests, or other
              concerns.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Magnetic>
              <a
                href="mailto:contact@juliandevelops.com?subject=Contact request"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-color)] px-4 py-2.5 text-sm font-semibold text-[#141414] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Mail className="h-4 w-4" />
                <span>Send email</span>
              </a>
            </Magnetic>
            <CopyButton
              value="contact@juliandevelops.com"
              label="Copy address"
              toastMessage="Copied contact@juliandevelops.com"
              className="px-4 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 bg-[var(--background)]/50 p-6 sm:p-8 md:col-span-5">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--headline-color)]">
              <KeyRound className="h-3.5 w-3.5 text-[var(--accent-color)]" />
              <span>OpenPGP</span>
            </p>
            <p className="mt-3 font-mono text-xs text-[var(--headline-color)]">
              openpgp.juliandevelops.com
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted-text)]">
              OpenPGP Web Key Directory endpoint for compatible mail clients.
              Security contact in{" "}
              <Link
                href="/.well-known/security.txt"
                className="text-[var(--headline-color)] underline decoration-[var(--accent-color)]/60 underline-offset-2 hover:text-[var(--accent-color)]"
              >
                security.txt
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyButton
              fetchUrl="/.well-known/pgp-key.txt"
              label="Copy PGP key"
              toastMessage="Copied OpenPGP public key"
            />
            <Link
              href="/.well-known/pgp-key.txt"
              className="inline-flex items-center gap-1 rounded-md border border-[var(--surface-border)] bg-[var(--surface-color)] px-3 py-1.5 text-xs font-medium text-[var(--headline-color)] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Raw key</span>
            </Link>
          </div>
        </div>
      </div>

      <section className="mb-14">
        <SectionHeader title="Work" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WORK_LINKS.map((item) => (
            <ContactTile key={item.label} item={item} />
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[var(--muted-text)]">
          Note: Keyoxide is currently experiencing issues, so verification may
          fail. See{" "}
          <Link
            href="https://codeberg.org/keyoxide/aspe-server-rs/issues/4"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--headline-color)] underline decoration-[var(--accent-color)]/50 underline-offset-2 hover:text-[var(--accent-color)]"
          >
            aspe-server-rs issue #4
          </Link>{" "}
          and{" "}
          <Link
            href="https://codeberg.org/keyoxide/keyoxide-web/issues/267"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--headline-color)] underline decoration-[var(--accent-color)]/50 underline-offset-2 hover:text-[var(--accent-color)]"
          >
            keyoxide-web issue #267
          </Link>{" "}
          for details.
        </p>
      </section>

      <section className="mb-14">
        <SectionHeader title="Direct messaging" />
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--headline-color)]">
              Primary
            </h3>
            <div className="space-y-3">
              {MESSAGING_PRIMARY.map((item) => (
                <ContactTile key={item.label} item={item} />
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--headline-color)]">
              Secondary
            </h3>
            <div className="space-y-3">
              {MESSAGING_SECONDARY.map((item) => (
                <ContactTile key={item.label} item={item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mb-14">
        <SectionHeader title="Socials" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIAL_LINKS.map((item) => (
            <ContactTile key={item.label} item={item} />
          ))}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-12">
        <div className="rounded-xl bg-[var(--surface-subtle)] p-6 md:col-span-5">
          <h2 className="text-xl font-semibold text-[var(--headline-color)]">
            Support
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-color)]">
            For support requests please refer to the dedicated support page.
          </p>
          <Link
            href="/support"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-color)] transition-colors hover:text-[var(--accent-hover)]"
          >
            <span>Open support page</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="rounded-xl bg-[var(--surface-subtle)] p-6 md:col-span-7">
          <h2 className="text-xl font-semibold text-[var(--headline-color)]">
            Other projects
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <a
              href="https://apps.apple.com/de/developer/julian-schumacher/id1681063160"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-3 rounded-lg bg-[var(--background)] p-4 transition-colors hover:bg-[var(--surface-color)]"
            >
              <div className="flex items-center justify-between text-xs text-[var(--text-color)]">
                <span>App Store</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted-text)] group-hover:text-[var(--accent-color)]" />
              </div>
              <Image
                src="/stores/app_store_icon.svg"
                alt="App Store"
                height={54}
                width={180}
                className="h-11 w-auto object-contain object-left"
              />
              <span className="text-xs text-[var(--muted-text)]">
                Julian Schumacher
              </span>
            </a>

            <a
              href="https://play.google.com/store/apps/developer?id=Julian+Schumacher"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-3 rounded-lg bg-[var(--background)] p-4 transition-colors hover:bg-[var(--surface-color)]"
            >
              <div className="flex items-center justify-between text-xs text-[var(--text-color)]">
                <span>Play Store</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted-text)] group-hover:text-[var(--accent-color)]" />
              </div>
              <Image
                src="/stores/play_store_icon.svg"
                alt="Play Store"
                height={54}
                width={180}
                className="h-11 w-auto object-contain object-left"
              />
              <span className="text-xs text-[var(--muted-text)]">
                Julian Schumacher
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
