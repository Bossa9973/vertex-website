"use client";

import { ArrowPathIcon } from "@heroicons/react/24/outline";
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
    title: "Zero 72-Hour Checks",
    description:
      "Exempt from Shrinkme.io and Turnstile activity renewal timers.",
  },
  {
    title: "No Ad-Unlock Gates",
    description:
      "Pterodactyl + Wings and Incus Bot + VMGuard unlocked immediately.",
  },
  {
    title: "Linux & Windows OS",
    description:
      "Deploy Linux templates, custom ISOs, or Windows Server.",
  },
  {
    title: "Eon CLI Pro Models",
    description:
      "Includes 2 Pro LLM models alongside the 10 free CLI models.",
  },
  {
    title: "Priority 5950X Nodes",
    description:
      "Bare-metal Zen 3 Proxmox KVM placement with DDR4 ECC and NVMe Gen4.",
  },
] as const;

export function PlansExplorer() {
  const { data, source, loading, refresh } = useVertexCatalog();
  const [mode, setMode] = useState<PlanMode>("free");
  const [freeView, setFreeView] = useState<FreeViewMode>("grid");

  const freeTabRef = useRef<HTMLButtonElement>(null);
  const paidTabRef = useRef<HTMLButtonElement>(null);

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
      <section id="tiers" aria-label="VPS Plans Explorer" className="space-y-6">
        {/* Controls Row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="VPS hosting tier mode"
            className="inline-flex w-full rounded-xl border border-white/[0.08] bg-[#0b0c10] p-1 sm:w-auto"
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
                "inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors sm:flex-initial",
                mode === "free"
                  ? "bg-white/[0.08] text-white"
                  : "text-neutral-400 hover:text-white",
              )}
            >
              <BoltMark className="h-3.5 w-3.5" />
              <span>Free / BOLTs ({platformPlans.length})</span>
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
                "inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors sm:flex-initial",
                mode === "paid"
                  ? "bg-blue-600 text-white"
                  : "text-neutral-400 hover:text-white",
              )}
            >
              <span>Paid Dedicated-IPv4 ({paidPlans.length})</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  source === "live" ? "bg-emerald-400" : "bg-neutral-500",
                )}
              />
              <span>
                {source === "live" ? "Live catalog" : "Reference catalog"}
              </span>
            </span>

            <span aria-hidden="true" className="text-white/20">
              /
            </span>

            <Link
              href="/status"
              className="tabular-nums transition-colors hover:text-white"
            >
              {inStockCount}/{data.nodes.length} nodes in stock
            </Link>

            <button
              type="button"
              onClick={() => void refresh()}
              disabled={loading}
              aria-label="Refresh live catalog from Vertex Panel"
              className="panel-btn-secondary inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-neutral-300 transition-colors hover:border-white/25 hover:text-white disabled:cursor-wait disabled:opacity-60"
            >
              <ArrowPathIcon
                className={cn("h-3.5 w-3.5", loading && "animate-spin")}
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
          <div className="flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-[#0b0c10] px-4 py-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-neutral-400">
              <span className="font-medium text-white">
                {HARDWARE_SPECS.cpuModel}
              </span>
              <span>13 GB – 96 GB {HARDWARE_SPECS.memoryType}</span>
              <span>{HARDWARE_SPECS.storageType}</span>
              <span className="font-mono text-amber-400 tabular-nums">
                {formatBolts(BOLTS_RULES.accountCap)} BOLTs cap · Max{" "}
                {BOLTS_RULES.maxActiveFreeInstances} VMs
              </span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="#calculator"
                className="font-mono text-xs font-medium text-amber-400 transition-colors hover:text-amber-300"
              >
                Open Calculator
              </a>

              <div
                role="group"
                aria-label="Plan layout view"
                className="inline-flex rounded-lg border border-white/[0.08] bg-black p-0.5 text-xs font-medium"
              >
                <button
                  type="button"
                  onClick={() => setFreeView("grid")}
                  aria-pressed={freeView === "grid"}
                  className={cn(
                    "cursor-pointer rounded-md px-2.5 py-1 transition-colors",
                    freeView === "grid"
                      ? "bg-white/[0.1] text-white"
                      : "text-neutral-400 hover:text-white",
                  )}
                >
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setFreeView("table")}
                  aria-pressed={freeView === "table"}
                  className={cn(
                    "cursor-pointer rounded-md px-2.5 py-1 transition-colors",
                    freeView === "table"
                      ? "bg-white/[0.1] text-white"
                      : "text-neutral-400 hover:text-white",
                  )}
                >
                  Table
                </button>
              </div>
            </div>
          </div>

          {freeView === "grid" ? (
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
              {platformPlans.map((plan) => {
                const isPopular =
                  Boolean(plan.popular) || plan.name === "VPS Medium";
                const isEnterprise = plan.bolts >= BOLTS_RULES.accountCap;
                const ramSharePct = Math.round((plan.ram_mb / maxRamMb) * 100);

                return (
                  <article
                    key={plan.id}
                    className="flex flex-col justify-between bg-[#0b0c10] p-5 transition-colors hover:bg-[#0f1117] sm:p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <h3 className="text-lg font-semibold tracking-tight text-white">
                              {plan.name}
                            </h3>
                            {isPopular && (
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-400">
                                Popular
                              </span>
                            )}
                            {isEnterprise && (
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                                Max Cap
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 font-mono text-xs text-neutral-500">
                            Proxmox KVM · Linux · Zero-IPv4 NAT
                          </p>
                        </div>

                        <div className="text-right font-mono tabular-nums">
                          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400">
                            <BoltMark className="h-3.5 w-3.5" />
                            <span>{formatBolts(plan.bolts)} BOLTs</span>
                          </div>
                          <p className="mt-0.5 text-xs text-neutral-400">
                            {plan.invites} invites / 30d
                          </p>
                        </div>
                      </div>

                      {/* Flat Hairline Specs Row */}
                      <dl className="mt-5 grid grid-cols-3 divide-x divide-white/[0.08] border-y border-white/[0.08] py-3">
                        <div className="pr-3">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                            CPU
                          </dt>
                          <dd className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                            {plan.cpu} Cores
                          </dd>
                        </div>
                        <div className="px-3">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                            DDR4 RAM
                          </dt>
                          <dd className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                            {formatRamGb(plan.ram_mb)}
                          </dd>
                        </div>
                        <div className="pl-3">
                          <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                            NVMe Disk
                          </dt>
                          <dd className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                            {plan.disk_gb} GB
                          </dd>
                        </div>
                      </dl>

                      {/* RAM Scale Bar */}
                      <div className="mt-3.5 space-y-1.5">
                        <div className="flex items-center justify-between font-mono text-[11px] text-neutral-500 tabular-nums">
                          <span>72h activity check · 30d cycle</span>
                          <span>{ramSharePct}% of max RAM</span>
                        </div>
                        <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              isEnterprise ? "bg-amber-400" : "bg-blue-500",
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
                          "inline-flex h-9 items-center justify-center rounded-xl px-4 text-xs font-semibold transition-all",
                          isPopular
                            ? "panel-cta hover:opacity-95"
                            : "panel-btn-secondary hover:border-white/25 hover:text-white",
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
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-wider text-neutral-400">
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
                  <tbody className="divide-y divide-white/[0.06] text-sm">
                    {platformPlans.map((plan) => {
                      const isPopular =
                        Boolean(plan.popular) || plan.name === "VPS Medium";
                      return (
                        <tr
                          key={plan.id}
                          className="transition-colors hover:bg-white/[0.03]"
                        >
                          <th scope="row" className="px-5 py-3.5 font-medium text-white">
                            <span>{plan.name}</span>
                            {isPopular && (
                              <span className="ml-2 font-mono text-[11px] uppercase text-blue-400">
                                Popular
                              </span>
                            )}
                          </th>
                          <td className="px-4 py-3.5 font-mono text-xs text-neutral-300 tabular-nums">
                            {plan.cpu} Cores
                          </td>
                          <td className="px-4 py-3.5 font-mono text-xs font-semibold text-white tabular-nums">
                            {formatRamGb(plan.ram_mb)}
                          </td>
                          <td className="px-4 py-3.5 font-mono text-xs text-neutral-300 tabular-nums">
                            {plan.disk_gb} GB
                          </td>
                          <td className="px-4 py-3.5 font-mono text-xs font-semibold text-amber-400 tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <BoltMark className="h-3.5 w-3.5" />
                              <span>{formatBolts(plan.bolts)}</span>
                            </span>
                          </td>
                          <td className="px-4 py-3.5 font-mono text-xs text-neutral-400 tabular-nums">
                            {plan.invites} invites
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <a
                              href={VERTEX_LINKS.panel}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="panel-btn-secondary inline-flex h-8 items-center rounded-xl px-3.5 text-xs font-medium transition-colors hover:border-white/25 hover:text-white"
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

        {/* TAB 2: PAID DEDICATED-IPv4 */}
        <div
          id="panel-paid-dedicated"
          role="tabpanel"
          aria-labelledby="tab-paid-dedicated"
          hidden={mode !== "paid"}
          className="space-y-6"
        >
          {/* Overview + 6 Benefits Connected Hairline Block */}
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]">
            <div className="flex flex-col gap-6 border-b border-white/[0.08] p-6 sm:p-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                  Dedicated Public IPv4 · Unmetered KVM
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  {PAID_VPS_CONFIG.headline}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-400">
                  {PAID_VPS_CONFIG.subheadline} {PAID_VPS_CONFIG.quoteNotice}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
                <p className="font-mono text-xs text-neutral-400">
                  Crypto accepted: {paymentCoinsLabel}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={VERTEX_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="panel-cta inline-flex h-10 items-center rounded-xl px-5 text-sm font-semibold transition-opacity hover:opacity-95"
                  >
                    Order via Discord Ticket
                  </a>
                  <a
                    href={VERTEX_LINKS.panel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="panel-btn-secondary inline-flex h-10 items-center rounded-xl px-4 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
                  >
                    Open Panel
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-px bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
              {PAID_BENEFITS.map((benefit) => (
                <div key={benefit.title} className="bg-[#0b0c10] p-5">
                  <h4 className="text-sm font-semibold text-white">
                    {benefit.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">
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
                <h4 className="text-lg font-semibold tracking-tight text-white">
                  {source === "live"
                    ? "Live Dedicated-IPv4 Plans"
                    : "Reference Dedicated-IPv4 Configurations"}
                </h4>
                <p className="text-xs text-neutral-400">
                  {source === "live"
                    ? "Synced from the Vertex Panel catalog API. Settled via Discord sales tickets."
                    : "Standard reference tiers. Open a Discord ticket for custom RAM, disk, or cluster quotes."}
                </p>
              </div>
              <p className="font-mono text-xs text-neutral-400">
                {paymentCoinsLabel}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
              {paidPlans.map((plan) => (
                <article
                  key={plan.id}
                  className="flex flex-col justify-between bg-[#0b0c10] p-5 transition-colors hover:bg-[#0f1117] sm:p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-blue-400">
                          Dedicated IPv4
                        </p>
                        <h5 className="mt-0.5 text-xl font-semibold tracking-tight text-white">
                          {plan.name}
                        </h5>
                      </div>

                      <div className="text-right font-mono tabular-nums">
                        <p className="text-2xl font-bold tracking-tight text-white">
                          ${Number(plan.price_usd).toFixed(plan.price_usd % 1 === 0 ? 0 : 2)}
                          <span className="text-xs font-normal text-neutral-400">
                            /mo
                          </span>
                        </p>
                        <p className="text-[11px] text-neutral-500">
                          30-day cycle
                        </p>
                      </div>
                    </div>

                    <dl className="mt-5 grid grid-cols-3 divide-x divide-white/[0.08] border-y border-white/[0.08] py-3">
                      <div className="pr-3">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                          vCPU
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                          {plan.cpu} Cores
                        </dd>
                      </div>
                      <div className="px-3">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                          DDR4 RAM
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                          {formatRamGb(plan.ram_mb)}
                        </dd>
                      </div>
                      <div className="pl-3">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                          NVMe Disk
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                          {plan.disk_gb} GB
                        </dd>
                      </div>
                    </dl>

                    {plan.description && (
                      <p className="mt-3.5 text-xs leading-relaxed text-neutral-400">
                        {plan.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-neutral-500">
                      {paymentCoinsLabel}
                    </span>
                    <a
                      href={VERTEX_LINKS.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="panel-cta inline-flex h-9 items-center rounded-xl px-4 text-xs font-semibold transition-opacity hover:opacity-95"
                    >
                      Order on Discord
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive BOLTs Calculator */}
      <BoltsCalculator plans={platformPlans} />

      {/* OS Templates Strip */}
      <section
        id="templates"
        aria-labelledby="os-templates-heading"
        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]"
      >
        <div className="flex flex-col gap-3 border-b border-white/[0.08] p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
              Cloud-Init OS Templates
            </p>
            <h2
              id="os-templates-heading"
              className="text-2xl font-semibold tracking-tight text-white"
            >
              Verified Linux Images &amp; Instant Reinstalls
            </h2>
            <p className="max-w-2xl text-sm text-neutral-400">
              Clean Cloud-Init templates with QEMU Guest Agent pre-installed,
              ready for instant deployment or reinstall from Vertex Panel.
            </p>
          </div>
          <span className="font-mono text-xs text-neutral-400 tabular-nums">
            {templates.length} active templates ({source === "live" ? "live" : "catalog"})
          </span>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-white/[0.08] px-6 py-5 sm:px-8">
          {templates.map((tpl) => (
            <span
              key={tpl.uuid}
              className="rounded-lg border border-white/[0.08] bg-black px-3 py-1.5 font-mono text-xs text-neutral-200"
            >
              {tpl.name}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="p-6 sm:px-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
              Free / BOLTs Tiers — Linux Only
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
              Free KVM tiers support Ubuntu 24.04/22.04, Debian 12, AlmaLinux 9,
              Alpine 3.19, and Arch. Windows OS is prohibited on free plans.
            </p>
          </div>
          <div className="p-6 sm:px-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
              Paid Dedicated-IPv4 — Linux &amp; Windows
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
              Paid servers unlock both Linux distributions and Windows Server
              alongside custom ISO mounting and full boot-order control.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
