"use client";

import { motion, useReducedMotion } from "framer-motion";
import NumberFlow from "@number-flow/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn, formatBolts } from "@/lib/utils";
import { VERTEX_LINKS } from "@/lib/vertex-data";

interface BeastTier {
  id: string;
  name: string;
  shortLabel: string;
  ramGb: number;
  vcpu: number;
  diskGb: number;
  bolts: number;
  invites: number;
  boostNote?: string;
}

const BEAST_TIERS: readonly BeastTier[] = [
  {
    id: "nano",
    name: "VPS Nano",
    shortLabel: "13 GB Nano",
    ramGb: 13,
    vcpu: 3,
    diskGb: 100,
    bolts: 1000,
    invites: 5,
  },
  {
    id: "medium",
    name: "VPS Medium",
    shortLabel: "32 GB Medium",
    ramGb: 32,
    vcpu: 8,
    diskGb: 300,
    bolts: 3000,
    invites: 15,
    boostNote: "or 1 Boost",
  },
  {
    id: "xl",
    name: "VPS XL",
    shortLabel: "50 GB XL",
    ramGb: 50,
    vcpu: 10,
    diskGb: 400,
    bolts: 4000,
    invites: 20,
  },
  {
    id: "enterprise",
    name: "VPS Enterprise",
    shortLabel: "96 GB Enterprise",
    ramGb: 96,
    vcpu: 16,
    diskGb: 800,
    bolts: 8000,
    invites: 40,
  },
];

const FLAG_NODES = [
  { code: "de", label: "Frankfurt, DE" },
  { code: "us", label: "Ashburn, US" },
  { code: "sg", label: "Singapore, SG" },
] as const;

export function BeastComparisonHero() {
  const [selectedId, setSelectedId] = useState<string>("medium");
  const prefersReducedMotion = useReducedMotion();
  const { data } = useVertexCatalog();

  const selectedTier =
    BEAST_TIERS.find((t) => t.id === selectedId) ?? BEAST_TIERS[1];

  const operationalNodes =
    data.nodes.length > 0
      ? data.nodes.filter((n) => n.status === "operational").length
      : 3;
  const totalNodes = data.nodes.length > 0 ? data.nodes.length : 3;

  const springTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 400, damping: 30, mass: 0.8 };

  return (
    <section className="relative overflow-hidden bg-black pb-20 pt-28 sm:pb-24 sm:pt-32">
      {/* Cobalt Ambient Background (Hue < 228° to keep pure dark cobalt, 0 purple P0s) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[520px] w-[860px] max-w-[96vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.22)_0%,rgba(32,108,232,0.12)_45%,transparent_72%)] blur-3xl" />
        <div className="grain absolute inset-0 opacity-[0.035]" />
      </div>

      {/* Editorial Header */}
      <div
        data-reveal=""
        className="mx-auto mb-10 max-w-5xl px-5 text-center sm:mb-12 sm:px-8"
      >
        <h1 className="text-[clamp(2.35rem,5.2vw,4.4rem)] font-semibold leading-[1.03] tracking-[-0.04em]">
          <span className="block text-white">
            A free VPS that doesn&apos;t feel free.
          </span>
          <span className="mt-1 block text-neutral-400">
            Up to 96 GB DDR4 on Ryzen 9 5950X.
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base text-neutral-300 sm:text-lg">
          Real Proxmox VE KVM servers earned through our Discord community with
          zero credit card. Need dedicated public IPv4 and zero checks? Paid
          tiers start at $14/mo.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={VERTEX_LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="panel-cta rounded-xl px-6 py-3 text-sm font-semibold tracking-[-0.01em] text-white transition-opacity hover:opacity-95"
          >
            Claim a free VPS
          </a>
          <a
            href="#plans"
            className="panel-btn-secondary rounded-xl px-6 py-3 text-sm font-medium tracking-[-0.01em] text-white/90 hover:text-white"
          >
            See all plans
          </a>
        </div>
      </div>

      {/* Hero Centerpiece — Interactive "Vertex Free Beast vs Typical Free Host" Glass Card */}
      <div data-reveal="" className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 border-t-blue-500/45 bg-neutral-900/70 shadow-[0px_0px_130px_-24px_rgba(37,99,235,0.45)] backdrop-blur-xl">
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] bg-black/40 px-5 py-4 sm:px-6">
            {/* Live Fleet Proof */}
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-1.5 overflow-hidden">
                {FLAG_NODES.map((node) => (
                  <span
                    key={node.code}
                    className="relative inline-flex h-5 w-5 shrink-0 overflow-hidden rounded-full ring-1 ring-black/60"
                    title={node.label}
                  >
                    <Image
                      src={`https://flagcdn.com/w40/${node.code}.png`}
                      alt={node.label}
                      fill
                      sizes="20px"
                      className="object-cover"
                      unoptimized
                    />
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>
                  {operationalNodes}/{totalNodes} Proxmox nodes online
                </span>
              </div>
            </div>

            {/* Spring Tier Switcher */}
            <div
              role="tablist"
              aria-label="Free Tier Presets"
              className="inline-flex rounded-xl border border-white/[0.08] bg-black/60 p-1"
            >
              {BEAST_TIERS.map((tier) => {
                const isSelected = tier.id === selectedId;
                return (
                  <button
                    key={tier.id}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(tier.id)}
                    className={cn(
                      "relative rounded-lg px-2.5 py-1.5 text-xs font-medium tracking-tight transition-colors sm:px-3 sm:text-xs",
                      isSelected
                        ? "text-white"
                        : "text-neutral-400 hover:text-white"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="beast-tier-active-pill"
                        transition={springTransition}
                        className="absolute inset-0 rounded-lg bg-blue-600 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tier.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hairline Comparison Table */}
          <div className="overflow-x-auto">
            <div className="min-w-[620px] divide-y divide-white/[0.07] text-sm">
              {/* Table Column Headers */}
              <div className="grid grid-cols-[1.1fr_1.4fr_1.6fr] px-5 py-3 text-xs font-mono uppercase tracking-wider text-neutral-400 sm:px-6">
                <div>Specification</div>
                <div>Typical free VPS host</div>
                <div className="border-l border-blue-500/20 bg-blue-500/[0.04] px-4 font-semibold text-white">
                  Vertex Nodes · {selectedTier.name}
                </div>
              </div>

              {/* Row 1: Memory */}
              <div className="grid grid-cols-[1.1fr_1.4fr_1.6fr] items-center px-5 py-3.5 sm:px-6">
                <div className="font-medium text-neutral-300">Memory (RAM)</div>
                <div className="text-neutral-500">512 MB – 1 GB shared</div>
                <div className="border-l border-blue-500/20 bg-blue-500/[0.04] px-4 font-semibold text-white">
                  <span className="font-mono text-base text-white">
                    <NumberFlow
                      value={selectedTier.ramGb}
                      locales="en-US"
                    />{" "}
                    GB
                  </span>{" "}
                  <span className="text-xs font-normal text-neutral-300">
                    DDR4 ECC
                  </span>
                </div>
              </div>

              {/* Row 2: Processor */}
              <div className="grid grid-cols-[1.1fr_1.4fr_1.6fr] items-center px-5 py-3.5 sm:px-6">
                <div className="font-medium text-neutral-300">Processor</div>
                <div className="text-neutral-500">Throttled 1 vCPU (fair-share)</div>
                <div className="border-l border-blue-500/20 bg-blue-500/[0.04] px-4 font-semibold text-white">
                  <span className="font-mono text-base text-white">
                    <NumberFlow
                      value={selectedTier.vcpu}
                      locales="en-US"
                    />{" "}
                    vCPU
                  </span>{" "}
                  <span className="text-xs font-normal text-neutral-300">
                    AMD Ryzen 9 5950X
                  </span>
                </div>
              </div>

              {/* Row 3: Virtualization */}
              <div className="grid grid-cols-[1.1fr_1.4fr_1.6fr] items-center px-5 py-3.5 sm:px-6">
                <div className="font-medium text-neutral-300">Virtualization</div>
                <div className="text-neutral-500">Locked container, no Docker / root</div>
                <div className="border-l border-blue-500/20 bg-blue-500/[0.04] px-4 font-medium text-white">
                  Full Proxmox VE KVM{" "}
                  <span className="text-xs text-neutral-400">
                    (root + nested VM / LXC)
                  </span>
                </div>
              </div>

              {/* Row 4: Storage */}
              <div className="grid grid-cols-[1.1fr_1.4fr_1.6fr] items-center px-5 py-3.5 sm:px-6">
                <div className="font-medium text-neutral-300">NVMe Storage</div>
                <div className="text-neutral-500">5 – 10 GB shared HDD/SATA</div>
                <div className="border-l border-blue-500/20 bg-blue-500/[0.04] px-4 font-semibold text-white">
                  <span className="font-mono text-base text-white">
                    <NumberFlow
                      value={selectedTier.diskGb}
                      locales="en-US"
                    />{" "}
                    GB
                  </span>{" "}
                  <span className="text-xs font-normal text-neutral-300">
                    NVMe Gen4
                  </span>
                </div>
              </div>

              {/* Row 5: Apps & Access */}
              <div className="grid grid-cols-[1.1fr_1.4fr_1.6fr] items-center px-5 py-3.5 sm:px-6">
                <div className="font-medium text-neutral-300">Apps & Access</div>
                <div className="text-neutral-500">Blocked ports, web-only terminal</div>
                <div className="border-l border-blue-500/20 bg-blue-500/[0.04] px-4 text-xs leading-relaxed text-white">
                  1-Click Pterodactyl + CF Tunnel & Zero-IPv4 SSH (sish, tmate,
                  sshx)
                </div>
              </div>

              {/* Row 6: Honest Requirement */}
              <div className="grid grid-cols-[1.1fr_1.4fr_1.6fr] items-center px-5 py-3.5 sm:px-6">
                <div className="font-medium text-neutral-300">Requirement</div>
                <div className="text-neutral-500">Credit card auto-charge trap</div>
                <div className="border-l border-blue-500/20 bg-blue-500/[0.04] px-4 font-medium text-white">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 font-mono text-sm font-semibold text-amber-400">
                      <BoltMark className="h-3.5 w-3.5 text-amber-400" />
                      {formatBolts(selectedTier.bolts)} BOLTs
                    </span>
                    <span className="text-xs text-neutral-300">
                      ({selectedTier.invites} Discord invites
                      {selectedTier.boostNote
                        ? ` · ${selectedTier.boostNote}`
                        : ""}
                      ) · 72h check
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Sub-Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-black/60 px-5 py-3 text-xs text-neutral-400 sm:px-6">
            <span>
              All free tiers renew monthly using community BOLTs with zero credit
              card required.
            </span>
            <Link
              href="/plans"
              className="font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              Compare all 10 free & 4 paid tiers →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
