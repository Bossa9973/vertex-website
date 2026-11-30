"use client";

import { ArrowRight, ArrowUpRight, Check } from "@phosphor-icons/react";
import Link from "next/link";
import { useMemo } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { useVertexCatalog } from "@/lib/catalog-client";
import {
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

const GOOD_FIT_FREE = [
  "Modded Minecraft and Rust networks over one click Pterodactyl",
  "Multi container Docker labs, staging stacks, and Discord bots",
  "Nested Incus hosting with isolated Linux containers for communities",
  "Builders testing bare metal Ryzen 9 hardware before scaling up",
] as const;

const BETTER_ON_PAID = [
  "Workloads requiring direct public ports without Cloudflare Tunnels",
  "Custom Windows ISOs and operating systems beyond standard Linux",
  "Automated always online uptime with zero 72 hour renewal checks",
  "Commercial white label reselling with automated crypto checkout",
] as const;

export function CompareHonestyBand() {
  const { data } = useVertexCatalog();

  const metrics = useMemo(() => {
    const freePlans =
      data.platform_plans.length > 0 ? data.platform_plans : FREE_BOLTS_PLANS;
    const paidPlans =
      data.paid_plans.length > 0 ? data.paid_plans : FALLBACK_PAID_PLANS;

    const minRamGb = Math.round(
      Math.min(...freePlans.map((plan) => plan.ram_mb)) / 1024,
    );
    const maxRamGb = Math.round(
      Math.max(...freePlans.map((plan) => plan.ram_mb)) / 1024,
    );
    const minCpu = Math.min(...freePlans.map((plan) => plan.cpu));
    const maxCpu = Math.max(...freePlans.map((plan) => plan.cpu));
    const maxDiskGb = Math.max(...freePlans.map((plan) => plan.disk_gb));
    const minPaidUsd = Math.min(...paidPlans.map((plan) => plan.price_usd));

    return {
      minRamGb,
      maxRamGb,
      minCpu,
      maxCpu,
      maxDiskGb,
      minPaidUsd,
    };
  }, [data.paid_plans, data.platform_plans]);

  const comparisonRows = useMemo(
    () =>
      [
        {
          category: "Cost",
          free: "$0, renewed every 72 hours from the dashboard",
          paid: `From $${metrics.minPaidUsd} a month in crypto, zero renewal checks`,
        },
        {
          category: "Resources",
          free: `${metrics.minRamGb} GB to ${metrics.maxRamGb} GB DDR4 ECC, ${metrics.minCpu} to ${metrics.maxCpu} vCPU, up to ${metrics.maxDiskGb} GB NVMe`,
          paid: "Dedicated allocation with Linux or Windows custom ISOs",
        },
        {
          category: "Networking",
          free: "NAT with outbound SSH (ssh.vertexnodes.top), tmate, sshx, and Cloudflare Tunnels",
          paid: "Dedicated public IPv4 with unrestricted inbound ports",
        },
        {
          category: "What it runs",
          free: "Pterodactyl, Minecraft, Rust, Docker, Discord bots, nested Incus",
          paid: "Production apps, Windows VMs, direct UDP/TCP game ports",
        },
        {
          category: "Best for",
          free: "Builders, modded game servers, labs, and active communities",
          paid: "Always online production workloads and white label resellers",
        },
      ] as const,
    [metrics],
  );

  return (
    <section
      id="compare"
      aria-labelledby="compare-honesty-heading"
      className="relative scroll-mt-24 overflow-x-hidden bg-black py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />

      <div className="container-page relative z-10">
        <ScrollReveal>
          <div className="max-w-[680px]">
            <p className="caption-4 font-mono text-neutral-400">./compare</p>
            <h2
              id="compare-honesty-heading"
              className="heading-2 mt-3 text-white"
            >
              Free vs. paid. What you get and where the limits are.
            </h2>
            <p className="body-3 mt-4 max-w-[65ch] text-[#A3A3A3]">
              Both paths run on bare metal AMD Ryzen 9 5950X nodes. Choose free
              BOLTs for tunneled workloads or paid dedicated IPv4 when you need
              open inbound ports and zero renewal checks.
            </p>
          </div>

          {/* Part A: 5-Row Single-DOM Comparison Grid */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#272727] bg-[#181818]">
            <div
              aria-hidden="true"
              className="hidden border-b border-[#272727] bg-[#000000] md:grid md:grid-cols-12"
            >
              <div className="caption-4 px-6 py-4 font-mono text-neutral-400 md:col-span-2">
                Scope
              </div>
              <div className="title-4 border-l border-[#272727] px-6 py-4 text-white md:col-span-5">
                Free (BOLTs)
              </div>
              <div className="title-4 border-l border-[#272727] px-6 py-4 text-white md:col-span-5">
                Paid (Dedicated IPv4)
              </div>
            </div>

            <div className="divide-y divide-[#272727]">
              {comparisonRows.map((row) => (
                <div
                  key={row.category}
                  className="grid grid-cols-1 md:grid-cols-12"
                >
                  <div className="title-4 px-6 pt-6 pb-2 font-mono text-white md:col-span-2 md:py-6">
                    {row.category}
                  </div>
                  <div className="min-w-0 px-6 py-3 md:col-span-5 md:border-l md:border-[#272727] md:py-6">
                    <span className="caption-4 mb-1 block font-mono text-neutral-400 md:hidden">
                      Free (BOLTs)
                    </span>
                    <p className="body-6 tabular-nums text-[#A3A3A3]">
                      {row.free}
                    </p>
                  </div>
                  <div className="min-w-0 px-6 pt-3 pb-6 md:col-span-5 md:border-l md:border-[#272727] md:py-6">
                    <span className="caption-4 mb-1 block font-mono text-neutral-400 md:hidden">
                      Paid (Dedicated IPv4)
                    </span>
                    <p className="body-6 tabular-nums text-white">{row.paid}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Part B: Honest 2-Column Qualification Split */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#272727] bg-[#181818] p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2">
                  <Check
                    className="h-4 w-4 shrink-0 text-[#10B981]"
                    weight="regular"
                    aria-hidden="true"
                  />
                  <span className="caption-4 font-mono text-[#A3A3A3]">
                    Recommended match
                  </span>
                </div>
                <h3 className="title-2 mt-3 text-white">
                  A good fit for free BOLTs
                </h3>
                <ul className="mt-4 space-y-3">
                  {GOOD_FIT_FREE.map((item) => (
                    <li
                      key={item}
                      className="body-6 flex items-start gap-3 text-[#A3A3A3]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                        weight="regular"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#272727] pt-4">
                <a
                  href={VERTEX_LINKS.panelRegister}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-sm inline-flex items-center gap-2 rounded-lg text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#A3A3A3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                >
                  <span>Create free server</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#A3A3A3]"
                    weight="regular"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>

            <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#272727] bg-[#181818] p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2">
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#A3A3A3]"
                    weight="regular"
                    aria-hidden="true"
                  />
                  <span className="caption-4 font-mono text-[#A3A3A3]">
                    When to upgrade
                  </span>
                </div>
                <h3 className="title-2 mt-3 text-white">
                  Better on a paid IPv4 plan
                </h3>
                <ul className="mt-4 space-y-3">
                  {BETTER_ON_PAID.map((item) => (
                    <li
                      key={item}
                      className="body-6 flex items-start gap-3 text-[#A3A3A3]"
                    >
                      <ArrowRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500"
                        weight="regular"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-[#272727] pt-4">
                <Link
                  href="/plans"
                  className="button-sm inline-flex items-center gap-2 rounded-lg text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#A3A3A3] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                >
                  <span>View paid plans</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#A3A3A3]"
                    weight="regular"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/resellers"
                  className="button-sm inline-flex items-center gap-2 rounded-lg text-[#A3A3A3] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                >
                  <span>Explore resellers</span>
                  <ArrowRight
                    className="h-4 w-4"
                    weight="regular"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
