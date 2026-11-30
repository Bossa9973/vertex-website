"use client";

import { ArrowsClockwise } from "@phosphor-icons/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn, formatBolts, formatRamGb } from "@/lib/utils";
import {
  BOLTS_RULES,
  FALLBACK_PAID_PLANS,
  FALLBACK_TEMPLATES,
  FREE_BOLTS_PLANS,
  HARDWARE_SPECS,
  PAID_VPS_CONFIG,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
import { BoltsCalculator } from "./bolts-calculator";

type PlanMode = "free" | "paid";
type FreeViewMode = "grid" | "table";

const PAID_BENEFITS = [
  {
    title: "Dedicated Public IPv4",
    description:
      "Routable public IPv4 with full port control and direct root SSH.",
  },
  {
    title: "Zero 72 hour checks",
    description:
      "Exempt from Shrinkme.io and Turnstile activity renewal timers.",
  },
  {
    title: "No ad unlock gates",
    description:
      "Pterodactyl + Wings and Incus Bot + VMGuard unlocked immediately.",
  },
  {
    title: "Linux & Windows OS",
    description:
      "Deploy Linux templates, custom ISOs, or Windows Server.",
  },
  {
    title: "Eon CLI Pro models",
    description:
      "Includes 2 Pro LLM models alongside the 10 free CLI models.",
  },
  {
    title: "Priority 5950X nodes",
    description:
      "Bare metal Zen 3 Proxmox KVM placement with DDR4 ECC and NVMe Gen4.",
  },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export function PlansExplorer() {
  const { data, source, loading, refresh } = useVertexCatalog();
  const [mode, setMode] = useState<PlanMode>("free");
  const [freeView, setFreeView] = useState<FreeViewMode>("grid");

  const freeTabRef = useRef<HTMLButtonElement>(null);
  const paidTabRef = useRef<HTMLButtonElement>(null);

  const showSkeleton = loading && source === "fallback";

  const platformPlans =
    data.platform_plans.length > 0 ? data.platform_plans : FREE_BOLTS_PLANS;
  const paidPlans =
    data.paid_plans.length > 0 ? data.paid_plans : FALLBACK_PAID_PLANS;
  const templates =
    data.templates.length > 0 ? data.templates : FALLBACK_TEMPLATES;

  const maxRamMb = Math.max(...platformPlans.map((p) => p.ram_mb), 98304);
  const inStockCount = data.nodes.filter((n) => n.in_stock).length;
  const paymentCoinsLabel = PAID_VPS_CONFIG.paymentCoins.join(" · ");

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (
      e.key === "ArrowRight" ||
      e.key === "ArrowLeft" ||
      e.key === "Home" ||
      e.key === "End"
    ) {
      e.preventDefault();
      let nextMode: PlanMode = mode;
      if (e.key === "Home") nextMode = "free";
      else if (e.key === "End") nextMode = "paid";
      else nextMode = mode === "free" ? "paid" : "free";

      setMode(nextMode);
      if (nextMode === "free") freeTabRef.current?.focus();
      else paidTabRef.current?.focus();
    }
  };

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Plans Explorer */}
      <section
        id="tiers"
        aria-label="VPS Plans Explorer"
        className="scroll-mt-28 space-y-6"
      >
        {/* Controls Row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="VPS hosting tier mode"
            className="inline-flex w-full rounded-xl border border-[#272727] bg-[#181818] p-1 sm:w-auto"
          >
            <button
              ref={freeTabRef}
              type="button"
              role="tab"
              id="tab-free-bolts"
              aria-selected={mode === "free"}
              aria-controls="panel-free-bolts"
              tabIndex={mode === "free" ? 0 : -1}
              onClick={() => setMode("free")}
              onKeyDown={handleTabKeyDown}
              className={cn(
                "inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 button-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] sm:flex-initial",
                mode === "free"
                  ? "bg-white font-semibold text-black"
                  : "text-white/65 hover:text-white",
                FOCUS_RING,
              )}
            >
              <BoltMark
                className={cn(
                  "h-3.5 w-3.5",
                  mode === "free" ? "text-black" : "text-white",
                )}
              />
              <span className="tabular-nums">
                Free / BOLTs ({platformPlans.length})
              </span>
            </button>

            <button
              ref={paidTabRef}
              type="button"
              role="tab"
              id="tab-paid-dedicated"
              aria-selected={mode === "paid"}
              aria-controls="panel-paid-dedicated"
              tabIndex={mode === "paid" ? 0 : -1}
              onClick={() => setMode("paid")}
              onKeyDown={handleTabKeyDown}
              className={cn(
                "inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 button-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] sm:flex-initial",
                mode === "paid"
                  ? "bg-white font-semibold text-black"
                  : "text-white/65 hover:text-white",
                FOCUS_RING,
              )}
            >
              <span className="tabular-nums">
                Paid Dedicated IPv4 ({paidPlans.length})
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono caption-4 text-white/65">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  source === "live" ? "bg-[#10B981]" : "bg-[#A3A3A3]",
                )}
              />
              <span>
                {source === "live" ? "Live catalog" : "Reference catalog"}
              </span>
            </span>

            <span aria-hidden="true" className="text-[#313131]">
              /
            </span>

            <Link
              href="/status"
              className={cn(
                "rounded tabular-nums transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white",
                FOCUS_RING,
              )}
            >
              {inStockCount}/{data.nodes.length} nodes in stock
            </Link>

            <button
              type="button"
              onClick={() => void refresh()}
              disabled={loading}
              aria-label="Refresh live catalog from Vertex Panel"
              className={cn(
                "panel-btn-secondary button-sm inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-white/80 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white active:scale-[0.98] disabled:cursor-wait disabled:opacity-60",
                FOCUS_RING,
              )}
            >
              <ArrowsClockwise
                className={cn("h-3.5 w-3.5", loading && "animate-spin")}
                weight="regular"
                aria-hidden="true"
              />
              <span>{loading ? "Syncing" : "Refresh"}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: FREE / BOLTs */}
        <div
          id="panel-free-bolts"
          role="tabpanel"
          aria-labelledby="tab-free-bolts"
          hidden={mode !== "free"}
          className="space-y-4"
        >
          {/* Spec Strip & View Switch */}
          <div className="flex flex-col gap-3 rounded-xl border border-[#272727] bg-[#181818] px-4 py-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 caption-4 text-white/65">
              <span className="font-medium text-white">
                {HARDWARE_SPECS.cpuModel}
              </span>
              <span className="tabular-nums">
                13 GB to 96 GB {HARDWARE_SPECS.memoryType}
              </span>
              <span>{HARDWARE_SPECS.storageType}</span>
              <span className="font-mono text-white tabular-nums">
                {formatBolts(BOLTS_RULES.accountCap)} BOLTs cap · Max{" "}
                {BOLTS_RULES.maxActiveFreeInstances} VMs
              </span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="#calculator"
                className={cn(
                  "rounded font-mono caption-4 font-medium text-white transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white/75",
                  FOCUS_RING,
                )}
              >
                Open calculator
              </a>

              <div
                role="group"
                aria-label="Plan layout view"
                className="inline-flex rounded-lg border border-[#272727] bg-black p-0.5 button-sm"
              >
                <button
                  type="button"
                  onClick={() => setFreeView("grid")}
                  aria-pressed={freeView === "grid"}
                  className={cn(
                    "cursor-pointer rounded-md px-2.5 py-1 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                    freeView === "grid"
                      ? "bg-white font-semibold text-black"
                      : "text-white/65 hover:text-white",
                    FOCUS_RING,
                  )}
                >
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setFreeView("table")}
                  aria-pressed={freeView === "table"}
                  className={cn(
                    "cursor-pointer rounded-md px-2.5 py-1 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                    freeView === "table"
                      ? "bg-white font-semibold text-black"
                      : "text-white/65 hover:text-white",
                    FOCUS_RING,
                  )}
                >
                  Table
                </button>
              </div>
            </div>
          </div>

          {showSkeleton ? (
            freeView === "grid" ? (
              <div
                aria-label="Loading VPS plans"
                className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#272727] bg-[#272727] md:grid-cols-2"
              >
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between bg-[#181818] p-5 sm:p-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-2">
                          <div className="h-5 w-32 animate-pulse rounded bg-[#272727]" />
                          <div className="h-3.5 w-44 animate-pulse rounded bg-[#272727]" />
                        </div>
                        <div className="space-y-1.5 text-right">
                          <div className="h-4 w-24 animate-pulse rounded bg-[#272727]" />
                          <div className="ml-auto h-3 w-16 animate-pulse rounded bg-[#272727]" />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 border-y border-[#272727] py-3">
                        <div className="h-9 animate-pulse rounded bg-[#272727]" />
                        <div className="h-9 animate-pulse rounded bg-[#272727]" />
                        <div className="h-9 animate-pulse rounded bg-[#272727]" />
                      </div>
                      <div className="h-1.5 w-full animate-pulse rounded-full bg-[#272727]" />
                    </div>
                    <div className="mt-5 flex justify-end">
                      <div className="h-9 w-28 animate-pulse rounded-lg bg-[#272727]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                aria-label="Loading VPS plans table"
                className="panel-surface overflow-hidden p-5 space-y-3"
              >
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-10 w-full animate-pulse rounded bg-[#272727]"
                  />
                ))}
              </div>
            )
          ) : freeView === "grid" ? (
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#272727] bg-[#272727] md:grid-cols-2">
              {platformPlans.map((plan) => {
                const isPopular =
                  Boolean(plan.popular) || plan.name === "VPS Medium";
                const isEnterprise = plan.bolts >= BOLTS_RULES.accountCap;
                const ramSharePct = Math.round((plan.ram_mb / maxRamMb) * 100);

                return (
                  <article
                    key={plan.id}
                    className="flex min-w-0 flex-col justify-between bg-[#181818] p-5 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F] sm:p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="title-2 text-white">
                              {plan.name}
                            </h3>
                            {isPopular && (
                              <span className="rounded border border-[#313131] bg-[#1F1F1F] px-2 py-0.5 font-mono caption-4 font-semibold text-white">
                                Popular
                              </span>
                            )}
                            {isEnterprise && (
                              <span className="rounded bg-white px-2 py-0.5 font-mono caption-4 font-semibold text-black">
                                Max cap
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 font-mono caption-4 text-white/45">
                            Proxmox KVM · Linux · Zero IPv4 NAT
                          </p>
                        </div>

                        <div className="text-right font-mono tabular-nums">
                          <div className="inline-flex items-center gap-1.5 title-4 text-white">
                            <BoltMark className="h-3.5 w-3.5 text-white" />
                            <span>{formatBolts(plan.bolts)} BOLTs</span>
                          </div>
                          <p className="mt-0.5 caption-4 text-white/65">
                            {plan.invites} invites / 30d
                          </p>
                        </div>
                      </div>

                      {/* Flat Hairline Specs Row */}
                      <dl className="mt-5 grid grid-cols-3 divide-x divide-[#272727] border-y border-[#272727] py-3">
                        <div className="pr-3">
                          <dt className="font-mono caption-4 text-white/45">
                            CPU
                          </dt>
                          <dd className="mt-0.5 font-mono title-4 text-white tabular-nums">
                            {plan.cpu} Cores
                          </dd>
                        </div>
                        <div className="px-3">
                          <dt className="font-mono caption-4 text-white/45">
                            DDR4 RAM
                          </dt>
                          <dd className="mt-0.5 font-mono title-4 text-white tabular-nums">
                            {formatRamGb(plan.ram_mb)}
                          </dd>
                        </div>
                        <div className="pl-3">
                          <dt className="font-mono caption-4 text-white/45">
                            NVMe Disk
                          </dt>
                          <dd className="mt-0.5 font-mono title-4 text-white tabular-nums">
                            {plan.disk_gb} GB
                          </dd>
                        </div>
                      </dl>

                      {/* RAM Scale Bar */}
                      <div className="mt-3.5 space-y-1.5">
                        <div className="flex items-center justify-between font-mono caption-4 text-white/45 tabular-nums">
                          <span>72h activity check · 30d cycle</span>
                          <span>{ramSharePct}% of max RAM</span>
                        </div>
                        <div className="h-1 w-full overflow-hidden rounded-full bg-[#272727]">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              isEnterprise ? "bg-white" : "bg-[#A3A3A3]",
                            )}
                            style={{ width: `${ramSharePct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-end">
                      <a
                        href={VERTEX_LINKS.panel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "inline-flex h-9 items-center justify-center px-4 button-sm transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                          isPopular
                            ? "panel-cta hover:opacity-90"
                            : "panel-btn-secondary hover:border-[#313131] hover:bg-[#1F1F1F]",
                          FOCUS_RING,
                        )}
                      >
                        Deploy on Panel
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="panel-surface overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#272727] font-mono caption-4 font-semibold text-white/65">
                      <th scope="col" className="px-5 py-3.5">
                        Plan
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        CPU
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        RAM
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        NVMe Disk
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        BOLTs / 30d
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        Invites
                      </th>
                      <th scope="col" className="px-5 py-3.5 text-right">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#272727] body-4">
                    {platformPlans.map((plan) => {
                      const isPopular =
                        Boolean(plan.popular) || plan.name === "VPS Medium";
                      return (
                        <tr
                          key={plan.id}
                          className="transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F]/60"
                        >
                          <th scope="row" className="px-5 py-3.5 font-medium text-white">
                            <span>{plan.name}</span>
                            {isPopular && (
                              <span className="ml-2 rounded border border-[#313131] bg-[#1F1F1F] px-2 py-0.5 font-mono caption-4 text-white">
                                Popular
                              </span>
                            )}
                          </th>
                          <td className="px-4 py-3.5 font-mono caption-4 text-white/80 tabular-nums">
                            {plan.cpu} Cores
                          </td>
                          <td className="px-4 py-3.5 font-mono caption-4 font-semibold text-white tabular-nums">
                            {formatRamGb(plan.ram_mb)}
                          </td>
                          <td className="px-4 py-3.5 font-mono caption-4 text-white/80 tabular-nums">
                            {plan.disk_gb} GB
                          </td>
                          <td className="px-4 py-3.5 font-mono caption-4 font-semibold text-white tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <BoltMark className="h-3.5 w-3.5 text-white" />
                              <span>{formatBolts(plan.bolts)}</span>
                            </span>
                          </td>
                          <td className="px-4 py-3.5 font-mono caption-4 text-white/65 tabular-nums">
                            {plan.invites} invites
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <a
                              href={VERTEX_LINKS.panel}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cn(
                                "panel-btn-secondary button-sm inline-flex h-8 items-center px-3.5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98]",
                                FOCUS_RING,
                              )}
                            >
                              Deploy
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* TAB 2: PAID DEDICATED IPv4 */}
        <div
          id="panel-paid-dedicated"
          role="tabpanel"
          aria-labelledby="tab-paid-dedicated"
          hidden={mode !== "paid"}
          className="space-y-6"
        >
          {/* Overview + 6 Benefits Connected Hairline Block */}
          <div className="panel-surface overflow-hidden">
            <div className="flex flex-col gap-6 border-b border-[#272727] p-6 sm:p-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono caption-4 text-white/65">
                  Dedicated Public IPv4 · Unmetered KVM
                </p>
                <h3 className="heading-3 text-white">
                  {PAID_VPS_CONFIG.headline}
                </h3>
                <p className="body-4 text-white/65">
                  {PAID_VPS_CONFIG.subheadline} {PAID_VPS_CONFIG.quoteNotice}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
                <p className="font-mono caption-4 text-white/65">
                  Crypto accepted: {paymentCoinsLabel}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={VERTEX_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "panel-cta button-md inline-flex h-10 items-center px-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]",
                      FOCUS_RING,
                    )}
                  >
                    Order via Discord ticket
                  </a>
                  <a
                    href={VERTEX_LINKS.panel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "panel-btn-secondary button-md inline-flex h-10 items-center px-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98]",
                      FOCUS_RING,
                    )}
                  >
                    Open Panel
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-px bg-[#272727] sm:grid-cols-2 lg:grid-cols-3">
              {PAID_BENEFITS.map((benefit) => (
                <div key={benefit.title} className="bg-[#181818] p-5">
                  <h4 className="title-4 text-white">
                    {benefit.title}
                  </h4>
                  <p className="mt-1 caption-4 leading-relaxed text-white/65">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Paid Plans List */}
          <div className="space-y-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h4 className="title-2 text-white">
                  {source === "live"
                    ? "Live Dedicated IPv4 plans"
                    : "Reference Dedicated IPv4 configurations"}
                </h4>
                <p className="caption-4 text-white/65">
                  {source === "live"
                    ? "Synced from the Vertex Panel catalog API. Settled via Discord sales tickets."
                    : "Standard reference tiers. Open a Discord ticket for custom RAM, disk, or cluster quotes."}
                </p>
              </div>
              <p className="font-mono caption-4 text-white/65">
                {paymentCoinsLabel}
              </p>
            </div>

            {showSkeleton ? (
              <div
                aria-label="Loading Paid VPS plans"
                className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#272727] bg-[#272727] md:grid-cols-2"
              >
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between bg-[#181818] p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-2">
                        <div className="h-3.5 w-24 animate-pulse rounded bg-[#272727]" />
                        <div className="h-6 w-36 animate-pulse rounded bg-[#272727]" />
                      </div>
                      <div className="h-8 w-20 animate-pulse rounded bg-[#272727]" />
                    </div>
                    <div className="grid grid-cols-3 gap-3 border-y border-[#272727] py-3">
                      <div className="h-9 animate-pulse rounded bg-[#272727]" />
                      <div className="h-9 animate-pulse rounded bg-[#272727]" />
                      <div className="h-9 animate-pulse rounded bg-[#272727]" />
                    </div>
                    <div className="flex justify-end">
                      <div className="h-9 w-32 animate-pulse rounded-lg bg-[#272727]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#272727] bg-[#272727] md:grid-cols-2">
                {paidPlans.map((plan) => (
                  <article
                    key={plan.id}
                    className="flex min-w-0 flex-col justify-between bg-[#181818] p-5 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F] sm:p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-mono caption-4 text-white/65">
                            Dedicated IPv4
                          </p>
                          <h5 className="mt-0.5 title-1 text-white">
                            {plan.name}
                          </h5>
                        </div>

                        <div className="text-right font-mono tabular-nums">
                          <p className="text-2xl font-bold tracking-tight text-white">
                            ${Number(plan.price_usd).toFixed(plan.price_usd % 1 === 0 ? 0 : 2)}
                            <span className="caption-4 font-normal text-white/65">
                              /mo
                            </span>
                          </p>
                          <p className="caption-4 text-white/45">
                            30 day cycle
                          </p>
                        </div>
                      </div>

                      <dl className="mt-5 grid grid-cols-3 divide-x divide-[#272727] border-y border-[#272727] py-3">
                        <div className="pr-3">
                          <dt className="font-mono caption-4 text-white/45">
                            vCPU
                          </dt>
                          <dd className="mt-0.5 font-mono title-4 text-white tabular-nums">
                            {plan.cpu} Cores
                          </dd>
                        </div>
                        <div className="px-3">
                          <dt className="font-mono caption-4 text-white/45">
                            DDR4 RAM
                          </dt>
                          <dd className="mt-0.5 font-mono title-4 text-white tabular-nums">
                            {formatRamGb(plan.ram_mb)}
                          </dd>
                        </div>
                        <div className="pl-3">
                          <dt className="font-mono caption-4 text-white/45">
                            NVMe Disk
                          </dt>
                          <dd className="mt-0.5 font-mono title-4 text-white tabular-nums">
                            {plan.disk_gb} GB
                          </dd>
                        </div>
                      </dl>

                      {plan.description && (
                        <p className="mt-3.5 caption-4 leading-relaxed text-white/65">
                          {plan.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono caption-4 text-white/45">
                        {paymentCoinsLabel}
                      </span>
                      <a
                        href={VERTEX_LINKS.discord}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "panel-cta button-sm inline-flex h-9 items-center px-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]",
                          FOCUS_RING,
                        )}
                      >
                        Order on Discord
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive BOLTs Calculator */}
      <BoltsCalculator plans={platformPlans} />

      {/* OS Templates Strip */}
      <section
        id="templates"
        aria-labelledby="os-templates-heading"
        className="panel-surface scroll-mt-28 overflow-hidden"
      >
        <div className="flex flex-col gap-3 border-b border-[#272727] p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1.5">
            <p className="font-mono caption-4 text-white/65">
              ./templates · Cloud Init OS templates
            </p>
            <h2
              id="os-templates-heading"
              className="heading-3 text-white"
            >
              Verified Linux images &amp; instant reinstalls
            </h2>
            <p className="body-4 max-w-2xl text-white/65">
              Clean Cloud Init templates with QEMU Guest Agent preinstalled,
              ready for instant deployment or reinstall from Vertex Panel.
            </p>
          </div>
          <span className="font-mono caption-4 text-white/65 tabular-nums">
            {templates.length} active templates ({source === "live" ? "live" : "catalog"})
          </span>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-[#272727] px-6 py-5 sm:px-8">
          {showSkeleton
            ? Array.from({ length: 6 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-8 w-28 animate-pulse rounded-lg bg-[#272727]"
                />
              ))
            : templates.map((tpl) => (
                <span
                  key={tpl.uuid}
                  className="rounded-lg border border-[#272727] bg-black px-3 py-1.5 font-mono caption-4 text-white/90"
                >
                  {tpl.name}
                </span>
              ))}
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#272727] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="p-6 sm:px-8">
            <p className="font-mono caption-3 font-semibold text-white">
              Free / BOLTs tiers: Linux only
            </p>
            <p className="mt-1.5 caption-4 leading-relaxed text-white/65">
              Free KVM tiers support Ubuntu 24.04/22.04, Debian 12, AlmaLinux 9,
              Alpine 3.19, and Arch. Windows OS is prohibited on free plans.
            </p>
          </div>
          <div className="p-6 sm:px-8">
            <p className="font-mono caption-3 font-semibold text-white">
              Paid Dedicated IPv4: Linux &amp; Windows
            </p>
            <p className="mt-1.5 caption-4 leading-relaxed text-white/65">
              Paid servers unlock both Linux distributions and Windows Server
              alongside custom ISO mounting and full boot order control.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
