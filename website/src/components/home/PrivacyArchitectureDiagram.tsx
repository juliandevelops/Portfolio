"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ManifestoReveal from "./ManifestoReveal";

export default function PrivacyArchitectureDiagram() {
  return (
    <section className="border-y border-[var(--surface-border)] bg-[var(--surface-subtle)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <SectionHeader title="Privacy and security" />

        <ManifestoReveal />

        {/* Asymmetric 2-column layout (prioritizes privacy commitment over 3 equal boxes) */}
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <div className="rounded-xl bg-[var(--surface-color)] p-7 sm:p-8 md:col-span-7">
            <h3 className="text-xl font-semibold text-[var(--headline-color)]">
              Privacy by default
            </h3>
            <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-[var(--text-color)]">
              Minimal data collection, transparent communication, and zero tracking.
              My apps currently send no data to the internet and only access what
              you enter yourself. Sensitive data is stored encrypted, and SwiftUI
              apps may sync privately to your personal iCloud.
            </p>
            <Link
              href="/legal/privacy"
              className="group mt-6 inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-color)] transition-colors hover:text-[var(--accent-hover)]"
            >
              <span>Read Privacy Policy</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-8 py-1 md:col-span-5 md:pl-4">
            <div>
              <h3 className="text-lg font-semibold text-[var(--headline-color)]">
                Based in Stuttgart
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-color)]">
                Studying Cyber Security at DHBW Stuttgart with a focus on applied
                security engineering.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--headline-color)]">
                What I do
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-color)]">
                Developing mobile and desktop applications with a focus on privacy,
                security, and user experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
