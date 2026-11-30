"use client";

import NumberFlow from "@number-flow/react";
import { motion, useReducedMotion } from "framer-motion";
import { type KeyboardEvent, useRef, useState } from "react";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn } from "@/lib/utils";
import {
  type CatalogNode,
  FREE_BOLTS_PLANS,
  type PlatformPlan,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

interface TierPreset {
  id: string;
  targetRamGb: number;
  fallbackPlanId: number;
  shortLabel: string;
  boostNote?: string;
}

const TIER_PRESETS: readonly TierPreset[] = [
  { id: "nano", targetRamGb: 13, fallbackPlanId: 1, shortLabel: "13 GB" },
  {
    id: "medium",
    targetRamGb: 32,
    fallbackPlanId: 5,
    shortLabel: "32 GB",
    boostNote: "or 1 Boost",
  },
  { id: "xl", targetRamGb: 50, fallbackPlanId: 7, shortLabel: "50 GB" },
  {
    id: "enterprise",
    targetRamGb: 96,
    fallbackPlanId: 10,
    shortLabel: "96 GB",
  },
];

function resolveTierPlan(
  preset: TierPreset,
  platformPlans: readonly PlatformPlan[],
): PlatformPlan {
  const fromCatalog =
    platformPlans.find(
      (p) => Math.round(p.ram_mb / 1024) === preset.targetRamGb,
    ) ?? platformPlans.find((p) => p.id === preset.fallbackPlanId);

  if (fromCatalog) return fromCatalog;

  return (
    FREE_BOLTS_PLANS.find((p) => p.id === preset.fallbackPlanId) ??
    FREE_BOLTS_PLANS[0]
  );
}

function formatNodeLocation(node: CatalogNode): string {
  const raw = (node.location_name ?? node.name).trim();
  const code = node.location_code?.toUpperCase();

  if (raw === "Frankfurt, Germany" || (code === "DE" && !raw.includes(","))) {
    return "Frankfurt, DE";
  }
  if (raw === "New York, USA") {
    return "New York, USA";
  }
  if (raw === "Singapore" || (code === "SG" && !raw.includes(","))) {
    return "Singapore, SG";
  }
  if (raw.includes(",")) return raw;
  return code ? `${raw}, ${code}` : raw;
}

export function BeastComparisonHero() {
  const [selectedId, setSelectedId] = useState<string>("medium");
  const prefersReducedMotion = useReducedMotion();
  const { data } = useVertexCatalog();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const sourcePlans =
    data.platform_plans.length > 0 ? data.platform_plans : FREE_BOLTS_PLANS;

  const resolvedTiers = TIER_PRESETS.map((preset) => {
    const plan = resolveTierPlan(preset, sourcePlans);
    const ramGb = Math.round(plan.ram_mb / 1024);
    return {
      ...preset,
      plan,
      ramGb,
    };
  });

  const selectedTier =
    resolvedTiers.find((t) => t.id === selectedId) ?? resolvedTiers[1];

  const isMaintenance =
    Boolean(data.meta.maintenance) || data.meta.status === "maintenance";
  const operationalNodes = data.nodes.filter(
    (node) => node.status === "operational",
  ).length;
  const totalNodes = data.nodes.length;

  const springTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 400, damping: 30, mass: 0.8 };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % resolvedTiers.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + resolvedTiers.length) % resolvedTiers.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = resolvedTiers.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = resolvedTiers[nextIndex];
      setSelectedId(target.id);
      tabRefs.current[target.id]?.focus();
    }
  };

  return (
    <section className="relative overflow-hidden bg-black pt-28 pb-14 sm:pt-32 sm:pb-20">
      {/* Subtle Cobalt Ambient Glow + Tactile Grain Material */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-0 h-[480px] w-[860px] max-w-[96vw] -translate-x-1/2 rounded-full opacity-90 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, var(--v-glow-primary) 0%, var(--v-glow-secondary) 45%, transparent 72%)",
          }}
        />
        <div className="grain absolute inset-0 opacity-[0.035]" />
      </div>

      <div className="container-page relative z-10">
        {/* Factual Spec Header */}
        <div className="max-w-3xl">
          <h1 className="text-[clamp(2.2rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
            Bare-metal Ryzen 9 5950X KVM servers.{" "}
            <span className="text-neutral-400">
              Community-earned or dedicated IPv4.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-400">
            Deploy 13 GB to 96 GB DDR4 ECC and NVMe Gen4 Proxmox KVM instances.
            Free tiers run on Discord BOLTs with a 72-hour renewal check; paid
            dedicated-IPv4 tiers start at $14/mo.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-cta inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-medium transition-all hover:brightness-110"
            >
              Open Panel
            </a>
            <a
              href="#plans"
              className="panel-btn-secondary inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
            >
              See all plans
            </a>
          </div>
        </div>

        {/* Live Catalog-Hydrated Tier Preview */}
        <div className="panel-surface relative mt-10 overflow-hidden rounded-2xl border-t-blue-500/45 shadow-[0px_0px_110px_-24px_rgba(37,99,235,0.38)] sm:mt-12">
          {/* Top Bar: Live Nodes & Tier Tabs */}
          <div className="flex flex-col gap-4 border-b border-white/[0.08] bg-black/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="space-y-1">
              <p className="font-mono text-xs tabular-nums text-white">
                {isMaintenance
                  ? `Maintenance active · ${operationalNodes}/${totalNodes} Proxmox nodes online`
                  : `${operationalNodes}/${totalNodes} Proxmox nodes operational`}
              </p>
              <p className="text-xs text-neutral-400">
                {data.nodes.map((node, index) => (
                  <span key={node.id}>
                    {index > 0 ? " · " : ""}
                    <span
                      className={
                        node.status === "maintenance"
                          ? "text-amber-400"
                          : node.status === "full"
                            ? "text-neutral-500"
                            : "text-neutral-300"
                      }
                    >
                      {formatNodeLocation(node)}
                    </span>
                  </span>
                ))}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Free BOLTs tier preview"
              className="grid grid-cols-2 gap-1 rounded-xl border border-white/[0.1] bg-black/60 p-1 sm:inline-flex"
            >
              {resolvedTiers.map((tier, index) => {
                const isSelected = tier.id === selectedTier.id;
                return (
                  <button
                    key={tier.id}
                    ref={(el) => {
                      tabRefs.current[tier.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`hero-tier-tab-${tier.id}`}
                    aria-selected={isSelected}
                    aria-controls="hero-tier-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedId(tier.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={cn(
                      "relative z-10 cursor-pointer rounded-xl px-3.5 py-2 text-xs font-medium tabular-nums transition-colors",
                      isSelected
                        ? "text-white"
                        : "text-neutral-400 hover:text-white",
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="beast-tier-active-pill"
                        transition={springTransition}
                        className="absolute inset-0 -z-10 rounded-xl border border-blue-400/50 bg-gradient-to-t from-blue-500 to-blue-600 shadow-lg shadow-blue-900/45"
                      />
                    )}
                    <span>{tier.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Spec Readout */}
          <div
            role="tabpanel"
            id="hero-tier-panel"
            aria-labelledby={`hero-tier-tab-${selectedTier.id}`}
            className="grid grid-cols-2 gap-px bg-white/[0.08] sm:grid-cols-4"
          >
            <div className="bg-[#090b10] p-5 sm:p-6">
              <div className="text-xs text-neutral-400">Memory</div>
              <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-white sm:text-3xl">
                <NumberFlow
                  value={selectedTier.ramGb}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />{" "}
                GB
              </div>
              <div className="mt-1 text-xs text-neutral-500">DDR4 ECC</div>
            </div>

            <div className="bg-[#090b10] p-5 sm:p-6">
              <div className="text-xs text-neutral-400">Compute</div>
              <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-white sm:text-3xl">
                <NumberFlow
                  value={selectedTier.plan.cpu}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />{" "}
                vCPU
              </div>
              <div className="mt-1 text-xs text-neutral-500">
                Ryzen 9 5950X
              </div>
            </div>

            <div className="bg-[#090b10] p-5 sm:p-6">
              <div className="text-xs text-neutral-400">Storage</div>
              <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-white sm:text-3xl">
                <NumberFlow
                  value={selectedTier.plan.disk_gb}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />{" "}
                GB
              </div>
              <div className="mt-1 text-xs text-neutral-500">NVMe Gen4</div>
            </div>

            <div className="bg-[#090b10] p-5 sm:p-6">
              <div className="text-xs text-neutral-400">
                {selectedTier.plan.name}
              </div>
              <div className="mt-2 flex items-center gap-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-white sm:text-3xl">
                <BoltMark className="h-4 w-4 text-amber-400" />
                <NumberFlow
                  value={selectedTier.plan.bolts}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />
              </div>
              <div className="mt-1 text-xs text-neutral-500">
                {selectedTier.plan.invites} invites
                {selectedTier.boostNote ? ` · ${selectedTier.boostNote}` : ""} ·
                72h check
              </div>
            </div>
          </div>

          {/* Factual Runtime Strip */}
          <div className="border-t border-white/[0.08] px-5 py-3.5 text-xs leading-relaxed text-neutral-400 sm:px-6">
            Proxmox VE KVM with root and nested LXC support · Outbound SSH (
            <span className="font-mono text-neutral-300">
              {VERTEX_LINKS.sshHost}
            </span>
            ), tmate, sshx, and noVNC · 1-Click Pterodactyl over Cloudflare
            Tunnel
          </div>
        </div>
      </div>
    </section>
  );
}
