import type { Metadata } from "next";
import { ComparisonMatrix } from "@/components/plans/comparison-matrix";
import { PlansExplorer } from "@/components/plans/plans-explorer";
import { HARDWARE_SPECS, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "KVM VPS Plans & BOLTs Calculator",
  description:
    "Compare all 10 Free / BOLTs AMD Ryzen 9 5950X KVM VPS tiers (13 GB to 96 GB DDR4 RAM), calculate your unlock tier with the interactive BOLTs calculator, or explore Paid Dedicated IPv4 KVM servers.",
  alternates: { canonical: "/plans" },
  openGraph: {
    title: "KVM VPS Plans & BOLTs Calculator · Vertex Nodes",
    description:
      "Deploy 13 GB to 96 GB DDR4 KVM VPS servers on AMD Ryzen 9 5950X hardware using community BOLTs or Paid Dedicated IPv4.",
    url: "/plans",
  },
  twitter: {
    title: "KVM VPS Plans & BOLTs Calculator · Vertex Nodes",
    description:
      "10 Free / BOLTs AMD Ryzen 9 5950X KVM VPS tiers + interactive BOLTs calculator + Paid Dedicated IPv4.",
  },
};

const ACTION_LINK_FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export default function PlansPage() {
  return (
    <div className="bg-black">
      {/* Page Header */}
      <section className="border-b border-[#272727] pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="container-page space-y-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono caption-4 text-white/65">
                ./plans · {HARDWARE_SPECS.cpuModel} · {HARDWARE_SPECS.hypervisor} · 13 GB to 96 GB DDR4
              </p>
              <h1 className="heading-1 text-white">
                Ryzen 9 5950X KVM plans
              </h1>
              <p className="body-2 max-w-2xl text-white/65">
                Deploy high RAM Linux KVM instances with community BOLTs, or run
                unmetered Dedicated Public IPv4 servers with Windows &amp; Linux
                support and no 72 hour checks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className={`panel-cta button-md inline-flex h-10 items-center justify-center px-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] ${ACTION_LINK_FOCUS}`}
              >
                Open Vertex Panel
              </a>
              <a
                href={VERTEX_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className={`panel-btn-secondary button-md inline-flex h-10 items-center justify-center px-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] ${ACTION_LINK_FOCUS}`}
              >
                Join Discord
              </a>
            </div>
          </div>

          <nav
            aria-label="On this page"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#272727] pt-4 caption-3 text-white/65"
          >
            <a
              href="#tiers"
              className={`rounded transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white ${ACTION_LINK_FOCUS}`}
            >
              VPS tiers
            </a>
            <a
              href="#calculator"
              className={`rounded transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white ${ACTION_LINK_FOCUS}`}
            >
              BOLTs calculator
            </a>
            <a
              href="#templates"
              className={`rounded transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white ${ACTION_LINK_FOCUS}`}
            >
              OS templates
            </a>
            <a
              href="#compare"
              className={`rounded transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white ${ACTION_LINK_FOCUS}`}
            >
              Free vs. paid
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
