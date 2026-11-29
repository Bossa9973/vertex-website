"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Coins,
  Cpu,
  Globe,
  HardDrive,
  Layers,
  LayoutGrid,
  List,
  MemoryStick,
  Monitor,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { VertexBoltIcon } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn, formatBolts, formatRamGb } from "@/lib/utils";
import {
  BOLTS_RULES,
  FALLBACK_TEMPLATES,
  FREE_BOLTS_PLANS,
  HARDWARE_SPECS,
  PAID_VPS_CONFIG,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
import { BoltsCalculator } from "./bolts-calculator";

type PlanMode = "free" | "paid";
type FreeViewMode = "cards" | "table";

const CRYPTO_BADGES = ["BTC", "ETH", "SOL", "USDT"] as const;

const PAID_BENEFITS = [
  {
    title: "Dedicated Public IPv4",
    description:
      "Dedicated routable IPv4 with full port control and direct root SSH — zero NAT restrictions.",
  },
  {
    title: "Zero 72-Hour Activity Checks",
    description:
      "Completely exempt from Shrinkme.io + Cloudflare Turnstile renewal timers.",
  },
  {
    title: "Zero Ad-Unlock Gates",
    description:
      "Instant access to Pterodactyl + Wings and Incus Bot + VMGuard with zero unlock links.",
  },
  {
    title: "Linux & Windows OS Support",
    description:
      "Deploy Ubuntu, Debian, AlmaLinux, custom ISOs, or Windows Server freely.",
  },
  {
    title: "Eon CLI Pro Models",
    description:
      "Active paid VPS holders unlock 2 exclusive Pro LLM models alongside all 10 free models.",
  },
  {
    title: "Priority Ryzen 9 5950X Nodes",
    description:
      "High-clock Zen 3 Proxmox KVM placement with DDR4 ECC RAM and NVMe Gen4 SSDs.",
  },
] as const;

export function PlansExplorer() {
  const { data, source, loading, refresh } = useVertexCatalog();
  const [mode, setMode] = useState<PlanMode>("free");
  const [freeView, setFreeView] = useState<FreeViewMode>("cards");

  const platformPlans =
    data.platform_plans.length > 0 ? data.platform_plans : FREE_BOLTS_PLANS;
  const paidPlans = data.paid_plans;
  const templates =
    data.templates.length > 0 ? data.templates : FALLBACK_TEMPLATES;

  const maxRamMb = Math.max(...platformPlans.map((p) => p.ram_mb), 98304);
  const inStockCount = data.nodes.filter((n) => n.in_stock).length;

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Plans Explorer Section */}
      <section id="tiers" aria-label="VPS Plans Explorer" className="space-y-6">
        {/* Top Control Bar: Mode Switcher + Live Catalog Source Pill */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Mode Switcher */}
          <div
            role="tablist"
            aria-label="VPS hosting tier mode"
            className="inline-flex w-full flex-col gap-1.5 rounded-card border border-line bg-plate p-1.5 sm:w-auto sm:flex-row sm:items-center"
          >
            <button
              type="button"
              role="tab"
              id="tab-free-bolts"
              aria-selected={mode === "free"}
              aria-controls="panel-free-bolts"
              onClick={() => setMode("free")}
              className={cn(
                "inline-flex cursor-pointer items-center justify-center gap-2 rounded-control px-4 py-2.5 text-sm font-semibold transition-all sm:justify-start",
                mode === "free"
                  ? "bg-surface text-text shadow-[inset_0_0_0_1px_var(--v-line-strong)]"
                  : "text-muted hover:text-text",
              )}
            >
              <VertexBoltIcon className="h-4 w-4" />
              <span>Free / BOLTs KVM VPS</span>
              <span className="rounded-capsule bg-bolts-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-bolts tabular-nums">
                {platformPlans.length} tiers
              </span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-paid-dedicated"
              aria-selected={mode === "paid"}
              aria-controls="panel-paid-dedicated"
              onClick={() => setMode("paid")}
              className={cn(
                "inline-flex cursor-pointer items-center justify-center gap-2 rounded-control px-4 py-2.5 text-sm font-semibold transition-all sm:justify-start",
                mode === "paid"
                  ? "bg-accent text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)]"
                  : "text-muted hover:text-text",
              )}
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Paid Dedicated-IPv4 VPS</span>
            </button>
          </div>

          {/* Live / Fallback Telemetry Pill + Refresh */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={cn(
                "inline-flex items-center gap-2 rounded-capsule border px-3 py-1.5 font-mono text-[11px] font-medium",
                source === "live"
                  ? "border-success/30 bg-success-soft text-success"
                  : "border-line bg-plate text-muted",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  source === "live" ? "bg-success" : "bg-faint",
                )}
              />
              <span>
                {source === "live"
                  ? "Live from Vertex Panel"
                  : "Standard Catalog"}
              </span>
            </div>

            <Link
              href="/status"
              className="inline-flex items-center gap-1.5 rounded-capsule border border-line bg-plate px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-line-strong hover:text-text"
            >
              <Server className="h-3 w-3 text-accent" aria-hidden="true" />
              <span className="tabular-nums">
                {inStockCount}/{data.nodes.length} nodes in stock
              </span>
            </Link>

            <button
              type="button"
              onClick={() => void refresh()}
              disabled={loading}
              aria-label="Refresh live catalog from Vertex Panel"
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-capsule border border-line bg-plate px-3 font-mono text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:text-text disabled:cursor-wait disabled:opacity-60"
            >
              <RefreshCw
                className={cn("h-3 w-3", loading && "animate-spin")}
                aria-hidden="true"
              />
              <span>{loading ? "Syncing..." : "Refresh"}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: FREE / BOLTs KVM VPS */}
        {mode === "free" && (
          <div
            id="panel-free-bolts"
            role="tabpanel"
            aria-labelledby="tab-free-bolts"
            className="space-y-6"
          >
            {/* Hardware & Economy Ribbon + View Switch */}
            <div className="plate-card flex flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5 font-medium text-text">
                  <Cpu className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{HARDWARE_SPECS.cpuModel}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MemoryStick
                    className="h-3.5 w-3.5 text-faint"
                    aria-hidden="true"
                  />
                  <span>13 GB – 96 GB {HARDWARE_SPECS.memoryType}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HardDrive
                    className="h-3.5 w-3.5 text-faint"
                    aria-hidden="true"
                  />
                  <span>{HARDWARE_SPECS.storageType}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-bolts">
                  <VertexBoltIcon className="h-3.5 w-3.5" />
                  <span>
                    {formatBolts(BOLTS_RULES.accountCap)} Cap · Max{" "}
                    {BOLTS_RULES.maxActiveFreeInstances} VMs
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-2 self-start md:self-auto">
                <a
                  href="#calculator"
                  className="inline-flex items-center gap-1 rounded-capsule border border-bolts/30 bg-bolts-soft px-3 py-1 font-mono text-[11px] font-semibold text-bolts transition-colors hover:brightness-110"
                >
                  <span>BOLTs Calculator</span>
                </a>
                <div
                  role="group"
                  aria-label="Plan layout view"
                  className="inline-flex rounded-capsule border border-line bg-surface p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setFreeView("cards")}
                    aria-pressed={freeView === "cards"}
                    aria-label="Card grid view"
                    className={cn(
                      "inline-flex h-7 w-8 cursor-pointer items-center justify-center rounded-capsule transition-colors",
                      freeView === "cards"
                        ? "bg-plate text-text shadow-xs"
                        : "text-faint hover:text-text",
                    )}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFreeView("table")}
                    aria-pressed={freeView === "table"}
                    aria-label="Compact table view"
                    className={cn(
                      "inline-flex h-7 w-8 cursor-pointer items-center justify-center rounded-capsule transition-colors",
                      freeView === "table"
                        ? "bg-plate text-text shadow-xs"
                        : "text-faint hover:text-text",
                    )}
                  >
                    <List className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {freeView === "cards" ? (
              /* 10 Plans in 2-col balanced grid (5 clean rows on md+) */
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {platformPlans.map((plan, index) => {
                  const isPopular = Boolean(plan.popular) || plan.name === "VPS Medium";
                  const isEnterprise = plan.bolts >= BOLTS_RULES.accountCap;
                  const ramSharePct = Math.round((plan.ram_mb / maxRamMb) * 100);

                  return (
                    <article
                      key={plan.id}
                      className={cn(
                        "group relative flex flex-col justify-between rounded-card border bg-plate p-5 transition-all duration-200 hover:border-line-strong sm:p-6",
                        isPopular
                          ? "border-accent/45 shadow-[0_0_36px_-18px_var(--v-glow-primary)]"
                          : isEnterprise
                            ? "border-bolts/40 shadow-[0_0_36px_-18px_var(--v-glow-secondary)]"
                            : "border-line",
                      )}
                    >
                      {/* Top Header */}
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[11px] font-medium text-faint tabular-nums">
                                TIER {String(index + 1).padStart(2, "0")}
                              </span>
                              {isPopular && (
                                <span className="inline-flex items-center gap-1 rounded-capsule bg-accent/15 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-accent uppercase">
                                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                                  <span>Popular</span>
                                </span>
                              )}
                              {isEnterprise && (
                                <span className="inline-flex items-center gap-1 rounded-capsule bg-bolts-soft px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-bolts uppercase">
                                  <span>Flagship · Max Cap</span>
                                </span>
                              )}
                            </div>
                            <h3 className="text-xl font-semibold tracking-tight text-text">
                              {plan.name}
                            </h3>
                          </div>

                          {/* Amber BOLTs Badge + Invites */}
                          <div className="flex flex-col items-end gap-1">
                            <span className="inline-flex items-center gap-1.5 rounded-capsule border border-bolts/30 bg-bolts-soft px-3 py-1 font-mono text-sm font-semibold text-bolts tabular-nums">
                              <VertexBoltIcon className="h-3.5 w-3.5" />
                              <span>{formatBolts(plan.bolts)} BOLTs</span>
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted tabular-nums">
                              <Users className="h-3 w-3 text-faint" aria-hidden="true" />
                              <span>{plan.invites} invites / 30d</span>
                            </span>
                          </div>
                        </div>

                        {/* Spec Grid (Geist Mono tabular-nums) */}
                        <div className="mt-5 grid grid-cols-3 gap-2.5">
                          <div className="rounded-row border border-line bg-surface/75 px-3 py-2.5">
                            <p className="flex items-center gap-1 font-mono text-[10px] font-medium tracking-wider text-faint uppercase">
                              <Cpu className="h-3 w-3 text-accent" aria-hidden="true" />
                              <span>CPU</span>
                            </p>
                            <p className="mt-1 font-mono text-base font-semibold text-text tabular-nums sm:text-lg">
                              {plan.cpu}{" "}
                              <span className="text-xs font-normal text-muted">
                                Cores
                              </span>
                            </p>
                            <p className="mt-0.5 truncate text-[10px] text-faint">
                              Ryzen 9 5950X
                            </p>
                          </div>

                          <div className="rounded-row border border-line bg-surface/75 px-3 py-2.5">
                            <p className="flex items-center gap-1 font-mono text-[10px] font-medium tracking-wider text-faint uppercase">
                              <MemoryStick
                                className="h-3 w-3 text-accent"
                                aria-hidden="true"
                              />
                              <span>Memory</span>
                            </p>
                            <p className="mt-1 font-mono text-base font-semibold text-text tabular-nums sm:text-lg">
                              {formatRamGb(plan.ram_mb)}
                            </p>
                            <p className="mt-0.5 truncate text-[10px] text-faint">
                              DDR4 ECC
                            </p>
                          </div>

                          <div className="rounded-row border border-line bg-surface/75 px-3 py-2.5">
                            <p className="flex items-center gap-1 font-mono text-[10px] font-medium tracking-wider text-faint uppercase">
                              <HardDrive
                                className="h-3 w-3 text-accent"
                                aria-hidden="true"
                              />
                              <span>Storage</span>
                            </p>
                            <p className="mt-1 font-mono text-base font-semibold text-text tabular-nums sm:text-lg">
                              {plan.disk_gb}{" "}
                              <span className="text-xs font-normal text-muted">
                                GB
                              </span>
                            </p>
                            <p className="mt-0.5 truncate text-[10px] text-faint">
                              NVMe SSD
                            </p>
                          </div>
                        </div>

                        {/* Subtle RAM Scale Bar */}
                        <div className="mt-4 space-y-1.5">
                          <div className="flex items-center justify-between font-mono text-[10px] text-faint tabular-nums">
                            <span>Proxmox KVM · Linux · Zero-IPv4 NAT</span>
                            <span>{ramSharePct}% of max RAM</span>
                          </div>
                          <div className="h-1 w-full overflow-hidden rounded-capsule bg-surface">
                            <div
                              className={cn(
                                "h-full rounded-capsule transition-all",
                                isEnterprise
                                  ? "bg-bolts"
                                  : isPopular
                                    ? "bg-accent"
                                    : "bg-accent/70",
                              )}
                              style={{ width: `${ramSharePct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Card Footer CTA */}
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                        <span className="text-xs text-muted">
                          72h activity check · 30d renewal
                        </span>
                        <a
                          href={VERTEX_LINKS.panel}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-capsule px-4 text-xs font-semibold transition-all active:scale-[0.98]",
                            isPopular
                              ? "bg-accent text-accent-contrast shadow-[0_0_20px_-6px_var(--v-glow-primary)] hover:brightness-110"
                              : "border border-line-strong bg-surface text-text hover:bg-raised",
                          )}
                        >
                          <span>Deploy on Panel</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              /* Compact Spec Table View */
              <div className="plate-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-line bg-surface/75 font-mono text-[11px] font-semibold tracking-wider text-faint uppercase">
                        <th scope="col" className="px-5 py-3.5">
                          Plan Tier
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          CPU (Ryzen 9 5950X)
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          RAM (DDR4)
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
                    <tbody className="divide-y divide-line">
                      {platformPlans.map((plan) => {
                        const isPopular =
                          Boolean(plan.popular) || plan.name === "VPS Medium";
                        return (
                          <tr
                            key={plan.id}
                            className="transition-colors hover:bg-surface/45"
                          >
                            <th scope="row" className="px-5 py-3.5 font-semibold text-text">
                              <div className="flex items-center gap-2">
                                <span>{plan.name}</span>
                                {isPopular && (
                                  <span className="rounded-capsule bg-accent/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent uppercase">
                                    Popular
                                  </span>
                                )}
                              </div>
                            </th>
                            <td className="px-4 py-3.5 font-mono text-sm text-text tabular-nums">
                              {plan.cpu} Cores
                            </td>
                            <td className="px-4 py-3.5 font-mono text-sm font-semibold text-text tabular-nums">
                              {formatRamGb(plan.ram_mb)}
                            </td>
                            <td className="px-4 py-3.5 font-mono text-sm text-muted tabular-nums">
                              {plan.disk_gb} GB
                            </td>
                            <td className="px-4 py-3.5">
                              <span className="inline-flex items-center gap-1 rounded-capsule bg-bolts-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-bolts tabular-nums">
                                <VertexBoltIcon className="h-3 w-3" />
                                <span>{formatBolts(plan.bolts)}</span>
                              </span>
                            </td>
                            <td className="px-4 py-3.5 font-mono text-sm text-muted tabular-nums">
                              {plan.invites} invites
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <a
                                href={VERTEX_LINKS.panel}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-8 items-center gap-1 rounded-capsule border border-line-strong bg-surface px-3.5 text-xs font-semibold text-text transition-colors hover:bg-raised"
                              >
                                <span>Deploy on Panel</span>
                                <ArrowUpRight
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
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
        )}

        {/* TAB 2: PAID DEDICATED-IPv4 VPS */}
        {mode === "paid" && (
          <div
            id="panel-paid-dedicated"
            role="tabpanel"
            aria-labelledby="tab-paid-dedicated"
            className="space-y-6"
          >
            {/* Always-Visible Paid Dedicated-IPv4 Benefits Card */}
            <div className="plate-card relative overflow-hidden p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full opacity-45 blur-3xl"
                style={{ background: "var(--v-glow-primary)" }}
              />

              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-2xl space-y-2.5">
                  <div className="inline-flex items-center gap-2 rounded-capsule border border-accent/30 bg-accent/12 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Dedicated Public IPv4 · Unmetered KVM</span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                    {PAID_VPS_CONFIG.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                    {PAID_VPS_CONFIG.subheadline} {PAID_VPS_CONFIG.quoteNotice}
                  </p>
                </div>

                {/* Crypto Payment Badges + Direct Quote CTA */}
                <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 inline-flex items-center gap-1 font-mono text-[11px] text-faint uppercase">
                      <Coins className="h-3.5 w-3.5 text-bolts" aria-hidden="true" />
                      <span>Crypto:</span>
                    </span>
                    {CRYPTO_BADGES.map((coin) => (
                      <span
                        key={coin}
                        className="rounded-capsule border border-line-strong bg-surface px-2.5 py-0.5 font-mono text-[11px] font-semibold text-text"
                      >
                        {coin}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={VERTEX_LINKS.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-control bg-accent px-5 text-sm font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)] transition-all hover:brightness-110 active:scale-[0.99]"
                    >
                      <span>Request Custom Quote on Discord</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={VERTEX_LINKS.panel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-control border border-line-strong bg-surface px-4 text-sm font-semibold text-text transition-colors hover:bg-raised"
                    >
                      <span>Open Panel</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* 6 Benefits Grid */}
              <div className="relative mt-7 grid grid-cols-1 gap-3.5 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-3">
                {PAID_BENEFITS.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="rounded-control border border-line bg-surface/75 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <h4 className="text-sm font-semibold text-text">
                        {benefit.title}
                      </h4>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Live USD Paid Plans Grid (if catalog.paid_plans has items) */}
            {paidPlans.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="text-lg font-semibold tracking-tight text-text">
                      {source === "live"
                        ? "Live Dedicated-IPv4 Plans"
                        : "Reference Dedicated-IPv4 Configurations"}
                    </h4>
                    <p className="text-xs text-muted">
                      {source === "live"
                        ? "Synced directly from Vertex Panel's public catalog API."
                        : "Standard reference specs — open a Discord sales ticket for custom RAM, storage, or bulk cluster quotes."}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-start rounded-capsule border border-line bg-plate px-3 py-1 font-mono text-[11px] text-muted sm:self-auto">
                    <span>Settled in BTC · ETH · SOL · USDT</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {paidPlans.map((plan) => (
                    <article
                      key={plan.id}
                      className="plate-card flex flex-col justify-between p-5 transition-colors hover:border-line-strong sm:p-6"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1 rounded-capsule bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-accent uppercase">
                              <ShieldCheck
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              <span>Dedicated IPv4</span>
                            </span>
                            <h5 className="text-xl font-semibold tracking-tight text-text">
                              {plan.name}
                            </h5>
                          </div>

                          <div className="text-right">
                            <p className="font-mono text-2xl font-bold tracking-tight text-text tabular-nums">
                              ${Number(plan.price_usd).toFixed(plan.price_usd % 1 === 0 ? 0 : 2)}
                              <span className="text-xs font-normal text-muted">
                                /mo
                              </span>
                            </p>
                            <p className="font-mono text-[10px] text-faint uppercase">
                              30-day cycle
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 grid grid-cols-3 gap-2.5">
                          <div className="rounded-row border border-line bg-surface/75 px-3 py-2.5">
                            <p className="font-mono text-[10px] text-faint uppercase">
                              vCPU
                            </p>
                            <p className="mt-1 font-mono text-base font-semibold text-text tabular-nums">
                              {plan.cpu} Cores
                            </p>
                          </div>
                          <div className="rounded-row border border-line bg-surface/75 px-3 py-2.5">
                            <p className="font-mono text-[10px] text-faint uppercase">
                              Memory
                            </p>
                            <p className="mt-1 font-mono text-base font-semibold text-text tabular-nums">
                              {formatRamGb(plan.ram_mb)}
                            </p>
                          </div>
                          <div className="rounded-row border border-line bg-surface/75 px-3 py-2.5">
                            <p className="font-mono text-[10px] text-faint uppercase">
                              NVMe Disk
                            </p>
                            <p className="mt-1 font-mono text-base font-semibold text-text tabular-nums">
                              {plan.disk_gb} GB
                            </p>
                          </div>
                        </div>

                        {plan.description && (
                          <p className="mt-3.5 text-xs leading-relaxed text-muted">
                            {plan.description}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                        <div className="flex items-center gap-1">
                          {CRYPTO_BADGES.map((coin) => (
                            <span
                              key={coin}
                              className="rounded-inset border border-line bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-muted"
                            >
                              {coin}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={VERTEX_LINKS.discord}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-capsule bg-accent px-4 text-xs font-semibold text-accent-contrast transition-all hover:brightness-110"
                          >
                            <span>Order via Discord</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                          <a
                            href={VERTEX_LINKS.panel}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1 rounded-capsule border border-line-strong bg-surface px-3.5 text-xs font-semibold text-text transition-colors hover:bg-raised"
                          >
                            <span>Panel</span>
                            <ArrowUpRight
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Interactive BOLTs Unlock Calculator */}
      <BoltsCalculator plans={platformPlans} />

      {/* OS Templates Strip */}
      <section
        id="templates"
        aria-labelledby="os-templates-heading"
        className="plate-card p-6 sm:p-8"
      >
        <div className="flex flex-col gap-4 border-b border-line pb-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cloud-Init OS Templates</span>
            </div>
            <h2
              id="os-templates-heading"
              className="text-2xl font-semibold tracking-tight text-text"
            >
              Instant Reinstalls &amp; Verified Images
            </h2>
            <p className="max-w-2xl text-sm text-muted">
              Provision and reinstall clean Cloud-Init images in seconds straight from
              Vertex Panel with QEMU Guest Agent pre-integrated.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-capsule border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted md:self-auto">
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                source === "live" ? "bg-success" : "bg-faint",
              )}
            />
            <span className="tabular-nums">
              {templates.length} active templates ({source === "live" ? "live" : "catalog"})
            </span>
          </span>
        </div>

        {/* Templates Chip Grid */}
        <div className="mt-5 flex flex-wrap gap-2.5">
          {templates.map((tpl) => (
            <div
              key={tpl.uuid}
              className="inline-flex items-center gap-2 rounded-row border border-line bg-surface/80 px-3.5 py-2 text-sm font-medium text-text transition-colors hover:border-line-strong"
            >
              <Terminal
                className="h-3.5 w-3.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>{tpl.name}</span>
            </div>
          ))}
        </div>

        {/* Clear Free vs Paid OS Policy Callouts */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 border-t border-line pt-5 md:grid-cols-2">
          <div className="flex items-start gap-3 rounded-control border border-bolts/25 bg-bolts-soft/60 p-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-inset bg-plate text-bolts">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wide text-text uppercase">
                Free / BOLTs Tiers — Linux Only
              </p>
              <p className="text-xs leading-relaxed text-muted">
                All free &amp; invite KVM tiers support Linux templates (Ubuntu, Debian,
                AlmaLinux, Alpine, Arch, Kali). Windows OS is strictly prohibited on free
                tiers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-control border border-accent/25 bg-accent/[0.08] p-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-inset bg-plate text-accent">
              <Monitor className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wide text-text uppercase">
                Paid Dedicated-IPv4 Tiers — Linux &amp; Windows
              </p>
              <p className="text-xs leading-relaxed text-muted">
                Paid dedicated-IPv4 servers unlock both Linux and Windows Server OS
                deployments plus custom ISO mounting and full boot-order control.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
