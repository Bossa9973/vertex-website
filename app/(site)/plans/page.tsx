import { ArrowUpRight, Cpu, Layers, Scale } from "lucide-react";
import type { Metadata } from "next";
import { ComparisonMatrix } from "@/components/plans/comparison-matrix";
import { PlansExplorer } from "@/components/plans/plans-explorer";
import { VertexBoltIcon } from "@/components/vertex-logo";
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
    <div className="relative overflow-x-clip">
      {/* Page Hero */}
      <section className="relative border-b border-line pt-[calc(var(--nav-height)+40px)] pb-12 sm:pt-[calc(var(--nav-height)+56px)] sm:pb-16">
        <div
          aria-hidden="true"
          className="grid-backdrop pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[min(760px,92vw)] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
          style={{ background: "var(--v-glow-primary)" }}
        />

        <div className="container-page relative space-y-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-capsule border border-line-strong bg-plate/90 px-3.5 py-1.5 font-mono text-[11px] font-medium text-muted backdrop-blur-md">
            <Cpu className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span className="text-text">{HARDWARE_SPECS.cpuModel}</span>
            <span className="opacity-40" aria-hidden="true">
              ·
            </span>
            <span>{HARDWARE_SPECS.hypervisor}</span>
            <span className="opacity-40" aria-hidden="true">
              ·
            </span>
            <span className="text-bolts">13 GB – 96 GB DDR4</span>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <h1 className="text-display font-semibold tracking-tight text-text">
                Ryzen 9 5950X KVM Plans
              </h1>
              <p className="text-lede max-w-2xl text-muted">
                Earn high-RAM Linux KVM servers for free through the community{" "}
                <span className="font-medium text-text">BOLTs economy</span>, or
                deploy unmetered{" "}
                <span className="font-medium text-text">Dedicated Public IPv4</span>{" "}
                machines with zero 72-hour checks and full Windows &amp; Linux support.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-capsule bg-accent px-5 text-sm font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)] transition-all hover:brightness-110"
              >
                <span>Open Vertex Panel</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={VERTEX_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-capsule border border-line-strong bg-plate px-5 text-sm font-semibold text-text transition-colors hover:bg-surface"
              >
                <span>Join Discord</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Section Quick-Jump Nav */}
          <nav
            aria-label="On this page"
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            <a
              href="#tiers"
              className="inline-flex items-center gap-1.5 rounded-capsule border border-line bg-plate px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-text"
            >
              <Cpu className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>VPS Tiers</span>
            </a>
            <a
              href="#calculator"
              className="inline-flex items-center gap-1.5 rounded-capsule border border-bolts/25 bg-bolts-soft px-3.5 py-1.5 text-xs font-medium text-bolts transition-colors hover:brightness-110"
            >
              <VertexBoltIcon className="h-3.5 w-3.5" />
              <span>BOLTs Calculator</span>
            </a>
            <a
              href="#templates"
              className="inline-flex items-center gap-1.5 rounded-capsule border border-line bg-plate px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-text"
            >
              <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>OS Templates</span>
            </a>
            <a
              href="#compare"
              className="inline-flex items-center gap-1.5 rounded-capsule border border-line bg-plate px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-text"
            >
              <Scale className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Free vs. Paid</span>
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
