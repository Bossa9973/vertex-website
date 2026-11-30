import type { Metadata } from "next";
import { ComparisonMatrix } from "@/components/plans/comparison-matrix";
import { PlansExplorer } from "@/components/plans/plans-explorer";
import { HARDWARE_SPECS, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "KVM VPS Plans & BOLTs Calculator",
  description:
    "Compare all 10 Free / BOLTs AMD Ryzen 9 5950X KVM VPS tiers (13 GB to 96 GB DDR4 RAM), calculate your unlock tier with the interactive BOLTs calculator, or explore Paid Dedicated-IPv4 KVM servers.",
  alternates: { canonical: "/plans" },
  openGraph: {
    title: "KVM VPS Plans & BOLTs Calculator · Vertex Nodes",
    description:
      "Deploy 13 GB to 96 GB DDR4 KVM VPS servers on AMD Ryzen 9 5950X hardware using community BOLTs or Paid Dedicated-IPv4.",
    url: "/plans",
  },
  twitter: {
    title: "KVM VPS Plans & BOLTs Calculator · Vertex Nodes",
    description:
      "10 Free / BOLTs AMD Ryzen 9 5950X KVM VPS tiers + interactive BOLTs calculator + Paid Dedicated-IPv4.",
  },
};

export default function PlansPage() {
  return (
    <div className="bg-black">
      {/* Page Header */}
      <section className="border-b border-white/[0.08] pt-[calc(var(--nav-height)+40px)] pb-10 sm:pt-[calc(var(--nav-height)+56px)] sm:pb-12">
        <div className="container-page space-y-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                {HARDWARE_SPECS.cpuModel} · {HARDWARE_SPECS.hypervisor} · 13 GB to 96 GB DDR4
              </p>
              <h1 className="text-display font-semibold tracking-tight text-white">
                Ryzen 9 5950X KVM Plans
              </h1>
              <p className="text-lede max-w-2xl text-neutral-400">
                Deploy high-RAM Linux KVM instances with community BOLTs, or run
                unmetered Dedicated Public IPv4 servers with Windows &amp; Linux
                support and no 72-hour checks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-cta inline-flex h-10 items-center justify-center rounded-xl px-5 text-sm font-semibold transition-opacity hover:opacity-95"
              >
                Open Vertex Panel
              </a>
              <a
                href={VERTEX_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-btn-secondary inline-flex h-10 items-center justify-center rounded-xl px-5 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
              >
                Join Discord
              </a>
            </div>
          </div>

          <nav
            aria-label="On this page"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-4 text-xs font-medium text-neutral-400"
          >
            <a href="#tiers" className="transition-colors hover:text-white">
              VPS Tiers
            </a>
            <a
              href="#calculator"
              className="text-amber-400 transition-colors hover:text-amber-300"
            >
              BOLTs Calculator
            </a>
            <a href="#templates" className="transition-colors hover:text-white">
              OS Templates
            </a>
            <a href="#compare" className="transition-colors hover:text-white">
              Free vs. Paid
            </a>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <div className="container-page space-y-16 py-12 sm:space-y-20 sm:py-16">
        <PlansExplorer />
        <ComparisonMatrix />
      </div>
    </div>
  );
}
