"use client";

import NumberFlow from "@number-flow/react";
import { ArrowRight } from "@phosphor-icons/react";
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

function formatNodeCity(node: CatalogNode): string {
  const raw = (node.location_name ?? node.name).trim();
  const code = node.location_code?.toUpperCase();

  if (raw.includes("Frankfurt") || code === "DE") {
    return "Frankfurt";
  }
  if (raw.includes("New York") || code === "US") {
    return "New York";
  }
  if (raw.includes("Singapore") || code === "SG") {
    return "Singapore";
  }
  return raw.split(",")[0]?.trim() || raw;
}

export function BeastComparisonHero() {
  const [selectedId, setSelectedId] = useState<string>("medium");
  const prefersReducedMotion = useReducedMotion();
  const { data, loading, source } = useVertexCatalog();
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
  const nodeCities = data.nodes.map(formatNodeCity).join(", ");
  const isSkeletonLoading = loading && source === "fallback";
  const discordMembers =
    typeof data.meta.discord_members === "number"
      ? data.meta.discord_members
      : null;

  const pillTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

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
    <section className="relative overflow-x-hidden bg-black pt-28 pb-16 sm:pt-32 sm:pb-20">
      {/* Subtle Cobalt Horizon Glow (Hero Only) + Architectural Grid + Tactile Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="blueprint-grid absolute inset-0 opacity-70" />
        <div
          className="absolute left-1/2 top-0 h-[480px] w-[860px] max-w-[96vw] -translate-x-1/2 rounded-full opacity-90 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, var(--v-glow-primary) 0%, var(--v-glow-secondary) 45%, transparent 72%)",
          }}
        />
        <div className="grain absolute inset-0 opacity-[0.04]" />
      </div>

      <div className="container-page relative z-10">
        {/* Hero Headline, Subheadline & Primary Action */}
        <div className="max-w-3xl">
          <h1 className="heading-1 hero-heading-gradient max-w-[680px]">
            Run bare metal Ryzen 9 KVM servers
            <br className="hidden sm:inline" /> without paying monthly hosting
            bills
          </h1>

          <p className="body-3 mt-4 max-w-[680px] text-neutral-300">
            Deploy 13 GB to 96 GB DDR4 ECC instances on Proxmox VE for game
            servers, Docker stacks, and Linux labs. Earn free capacity with
            Discord BOLTs or unlock dedicated IPv4 from $14 a month in crypto.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-cta inline-flex items-center gap-2 rounded-lg py-2 px-3 button-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <span>Deploy a free 13 GB VPS</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#plans"
              className="button-md text-neutral-300 underline decoration-white/25 underline-offset-4 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:decoration-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              Explore all 10 sizes
            </a>
          </div>

          {/* Live Proof Line */}
          <p className="caption-1 mt-6 text-neutral-400" aria-live="polite">
            {isSkeletonLoading ? (
              <span className="inline-flex flex-wrap items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-8 animate-pulse rounded bg-white/15"
                />
                <span>Proxmox nodes online · {nodeCities}</span>
              </span>
            ) : (
              <span>
                <span className="font-mono tabular-nums text-neutral-200">
                  {operationalNodes}/{totalNodes}
                </span>{" "}
                Proxmox nodes online · {nodeCities}
                {discordMembers !== null
                  ? ` · ${discordMembers.toLocaleString("en-US")} builders on Discord`
                  : null}
              </span>
            )}
          </p>
        </div>

        {/* Interactive 4-Tier Ryzen 9 Hardware Selector */}
        <div className="panel-surface relative mt-10 overflow-hidden rounded-2xl p-2 shadow-[0px_0px_110px_-24px_rgba(37,99,235,0.38)] sm:mt-12">
          {/* Header Bar: Hardware Context & Tier Tabs */}
          <div className="flex flex-col gap-4 rounded-lg p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 space-y-1">
              <p className="title-4 text-white">
                {isMaintenance
                  ? "Cluster maintenance window active"
                  : "AMD Ryzen 9 5950X bare metal clusters"}
              </p>
              <p className="caption-2 text-neutral-400">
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
                      {formatNodeCity(node)}
                    </span>
                  </span>
                ))}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Free BOLTs tier preview"
              className="grid grid-cols-2 gap-2 rounded-2xl border border-white/[0.1] bg-black/70 p-2 sm:inline-flex sm:items-center"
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
                      "button-sm relative z-10 cursor-pointer rounded-lg px-3 py-2 font-mono tabular-nums transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400",
                      isSelected
                        ? "text-white"
                        : "text-neutral-400 hover:text-white",
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="beast-tier-active-pill"
                        transition={pillTransition}
                        className="absolute inset-0 -z-10 rounded-lg border border-blue-400/50 bg-gradient-to-t from-blue-600 to-blue-500 shadow-lg shadow-blue-900/45"
                      />
                    )}
                    <span>{tier.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Spec Readout Grid */}
          <div
            role="tabpanel"
            id="hero-tier-panel"
            aria-labelledby={`hero-tier-tab-${selectedTier.id}`}
            className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            <div className="panel-well rounded-lg p-4 sm:p-6">
              <div className="caption-3 text-neutral-400">Memory</div>
              <div className="heading-3 mt-2 font-mono tabular-nums text-white">
                <NumberFlow
                  value={selectedTier.ramGb}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />{" "}
                GB
              </div>
              <div className="caption-4 mt-1 text-neutral-400">DDR4 ECC</div>
            </div>

            <div className="panel-well rounded-lg p-4 sm:p-6">
              <div className="caption-3 text-neutral-400">Compute</div>
              <div className="heading-3 mt-2 font-mono tabular-nums text-white">
                <NumberFlow
                  value={selectedTier.plan.cpu}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />{" "}
                vCPU
              </div>
              <div className="caption-4 mt-1 font-mono text-neutral-400">
                Ryzen 9 5950X
              </div>
            </div>

            <div className="panel-well rounded-lg p-4 sm:p-6">
              <div className="caption-3 text-neutral-400">Storage</div>
              <div className="heading-3 mt-2 font-mono tabular-nums text-white">
                <NumberFlow
                  value={selectedTier.plan.disk_gb}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />{" "}
                GB
              </div>
              <div className="caption-4 mt-1 font-mono text-neutral-400">
                NVMe Gen4
              </div>
            </div>

            <div className="panel-well rounded-lg p-4 sm:p-6">
              <div className="caption-3 text-neutral-400">
                {selectedTier.plan.name}
              </div>
              <div className="heading-3 mt-2 flex items-center gap-2 font-mono tabular-nums text-white">
                <BoltMark className="h-4 w-4 shrink-0 text-amber-400" />
                <NumberFlow
                  value={selectedTier.plan.bolts}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />
              </div>
              <div className="caption-4 mt-1 font-mono text-neutral-400">
                {selectedTier.plan.invites} invites
                {selectedTier.boostNote ? ` · ${selectedTier.boostNote}` : ""} ·
                72h check
              </div>
            </div>
          </div>

          {/* Factual Runtime Strip */}
          <div className="panel-well mt-2 rounded-lg px-4 py-3">
            <p className="caption-2 break-words text-neutral-400">
              Proxmox VE KVM with root and nested LXC support · Outbound SSH (
              <span className="font-mono break-words text-neutral-200">
                ssh {VERTEX_LINKS.sshHost}
              </span>
              ), tmate, sshx, and noVNC · One click Pterodactyl over Cloudflare
              Tunnel
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
