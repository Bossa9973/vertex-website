"use client";

import NumberFlow from "@number-flow/react";
import { ArrowRight, CaretDown } from "@phosphor-icons/react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn, formatBolts, formatRamGb } from "@/lib/utils";
import {
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  type PaidPlan,
  type PlatformPlan,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

type TierMode = "free" | "paid";

const FEATURED_FREE_IDS = new Set([1, 2, 5, 8, 10]);

export function TierSelectorSection() {
  const [mode, setMode] = useState<TierMode>("free");
  const [selectedFreeId, setSelectedFreeId] = useState<number>(5);
  const [selectedPaidId, setSelectedPaidId] = useState<number>(101);
  const [showAllRows, setShowAllRows] = useState<boolean>(false);
  const { data } = useVertexCatalog();

  const freePlans: readonly PlatformPlan[] = useMemo(
    () =>
      data.platform_plans.length > 0 ? data.platform_plans : FREE_BOLTS_PLANS,
    [data.platform_plans],
  );

  const paidPlans: readonly PaidPlan[] = useMemo(
    () => (data.paid_plans.length > 0 ? data.paid_plans : FALLBACK_PAID_PLANS),
    [data.paid_plans],
  );

  const signatureFree = useMemo(() => {
    const picked = freePlans.filter((p) => FEATURED_FREE_IDS.has(p.id));
    return picked.length >= 4 ? picked.slice(0, 5) : freePlans.slice(0, 5);
  }, [freePlans]);

  const activeFree =
    freePlans.find((p) => p.id === selectedFreeId) ??
    signatureFree[2] ??
    freePlans[0];
  const activePaid =
    paidPlans.find((p) => p.id === selectedPaidId) ?? paidPlans[0];

  return (
    <section
      id="tiers"
      aria-labelledby="tiers-heading"
      className="relative border-b border-white/[0.08] bg-[#06070a] py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        {/* Header + Clean Mode Switcher (Zero Sliders) */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[600px]">
            <p className="caption-4 font-mono text-sky-400">./tiers</p>
            <h2 id="tiers-heading" className="heading-2 mt-2.5 text-white">
              13 GB to 96 GB DDR4 ECC. Pick your size.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Hosting billing mode"
            className="inline-flex w-full rounded-xl border border-white/10 bg-[#0c1018] p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "free"}
              onClick={() => setMode("free")}
              className={cn(
                "flex-1 cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:flex-initial sm:px-4 sm:text-sm",
                mode === "free"
                  ? "bg-white text-[#06070a]"
                  : "text-slate-300 hover:text-white",
              )}
            >
              Free · BOLTs
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "paid"}
              onClick={() => setMode("paid")}
              className={cn(
                "flex-1 cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:flex-initial sm:px-4 sm:text-sm",
                mode === "paid"
                  ? "bg-blue-600 text-white shadow-[0_6px_20px_-6px_rgba(37,99,235,0.75)]"
                  : "text-slate-300 hover:text-white",
              )}
            >
              Paid · Dedicated IPv4
            </button>
          </div>
        </div>

        {/* Clickable Tier Strip */}
        {mode === "free" ? (
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {signatureFree.map((plan) => {
              const selected = plan.id === activeFree.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedFreeId(plan.id)}
                  className={cn(
                    "relative flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all",
                    selected
                      ? "border-sky-400/55 bg-gradient-to-b from-sky-500/[0.12] to-[#0c1018] shadow-[inset_0_1px_0_rgba(125,211,252,0.2)]"
                      : "border-white/[0.09] bg-[#0c1018] hover:border-white/20 hover:bg-[#111726]",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="caption-4 font-mono text-slate-300">
                        {plan.name}
                      </span>
                      {plan.popular && (
                        <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-white tabular-nums">
                      {formatRamGb(plan.ram_mb)}
                    </p>
                    <p className="caption-5 mt-1 font-mono text-slate-400 tabular-nums">
                      {plan.cpu} vCPU · {plan.disk_gb} GB NVMe
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300 tabular-nums">
                      <BoltMark className="h-3.5 w-3.5 text-amber-400" />
                      {formatBolts(plan.bolts)}
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {plan.invites} invites
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {paidPlans.map((plan, idx) => {
              const selected = plan.id === activePaid.id;
              const isPopular = idx === 1;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPaidId(plan.id)}
                  className={cn(
                    "relative flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all",
                    selected
                      ? "border-blue-400/60 bg-gradient-to-b from-blue-600/20 to-[#0c1018] shadow-[inset_0_1px_0_rgba(147,197,253,0.22)]"
                      : "border-white/[0.09] bg-[#0c1018] hover:border-white/20 hover:bg-[#111726]",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="caption-4 font-mono text-slate-300">
                        {plan.name.replace("Dedicated KVM ", "")}
                      </span>
                      {isPopular && (
                        <span className="rounded-full border border-blue-400/40 bg-blue-500/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-blue-200">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex items-baseline gap-1 font-mono">
                      <span className="text-3xl font-bold tracking-tight text-white tabular-nums">
                        ${plan.price_usd}
                      </span>
                      <span className="text-xs text-slate-400">/mo</span>
                    </div>
                    <p className="caption-4 mt-2 font-mono text-sky-300 tabular-nums">
                      {formatRamGb(plan.ram_mb)} DDR4 · {plan.cpu} vCPU ·{" "}
                      {plan.disk_gb} GB NVMe
                    </p>
                  </div>

                  <p className="caption-5 mt-4 border-t border-white/[0.08] pt-3 font-mono text-slate-400">
                    Dedicated IPv4 · Zero 72h checks
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Live Selected Tier Spec Readout Bar */}
        <div className="vertex-card mt-5 flex flex-col justify-between gap-6 p-5 sm:p-6 lg:flex-row lg:items-center">
          <dl className="grid grid-cols-2 gap-6 font-mono tabular-nums sm:grid-cols-4 lg:gap-10">
            <div>
              <dt className="caption-5 text-slate-400">DDR4 ECC RAM</dt>
              <dd className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                <NumberFlow
                  value={
                    mode === "free"
                      ? Math.round(activeFree.ram_mb / 1024)
                      : Math.round(activePaid.ram_mb / 1024)
                  }
                />{" "}
                GB
              </dd>
            </div>
            <div>
              <dt className="caption-5 text-slate-400">Ryzen 9 5950X</dt>
              <dd className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                <NumberFlow
                  value={mode === "free" ? activeFree.cpu : activePaid.cpu}
                />{" "}
                vCPU
              </dd>
            </div>
            <div>
              <dt className="caption-5 text-slate-400">NVMe Gen4</dt>
              <dd className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                <NumberFlow
                  value={mode === "free" ? activeFree.disk_gb : activePaid.disk_gb}
                />{" "}
                GB
              </dd>
            </div>
            <div>
              <dt className="caption-5 text-slate-400">
                {mode === "free" ? "BOLTs / 30 days" : "Crypto / 30 days"}
              </dt>
              <dd
                className={cn(
                  "mt-1 text-2xl font-bold sm:text-3xl",
                  mode === "free" ? "text-amber-300" : "text-sky-300",
                )}
              >
                {mode === "free" ? (
                  <NumberFlow
                    value={activeFree.bolts}
                    locales="en-US"
                    format={{ useGrouping: true }}
                  />
                ) : (
                  <>
                    $<NumberFlow value={activePaid.price_usd} />
                  </>
                )}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={
                mode === "free"
                  ? VERTEX_LINKS.panelRegister
                  : VERTEX_LINKS.discord
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#06070a] transition-colors hover:bg-sky-100"
            >
              <span>
                {mode === "free"
                  ? `Deploy ${activeFree.name}`
                  : `Order ${activePaid.name}`}
              </span>
              <ArrowRight className="h-4 w-4" weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Optional Compact Drawer for All 10 Free + 4 Paid Tiers */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            aria-expanded={showAllRows}
            onClick={() => setShowAllRows((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#0c1018] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/20 hover:text-white"
          >
            <span>
              {showAllRows
                ? "Hide full 14-tier catalog"
                : `View all ${freePlans.length} free & ${paidPlans.length} paid sizes`}
            </span>
            <CaretDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-300",
                showAllRows && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>

          <Link
            href="/plans"
            className="text-xs font-medium text-slate-300 transition-colors hover:text-white"
          >
            Open interactive BOLTs calculator on /plans →
          </Link>
        </div>

        {showAllRows && (
          <div className="vertex-card mt-4 overflow-hidden">
            <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="divide-y divide-white/[0.06]">
                <div className="bg-[#101624] px-4 py-2.5 font-mono text-xs font-semibold text-amber-300">
                  Free BOLTs KVM Tiers ({freePlans.length})
                </div>
                {freePlans.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 px-4 py-2.5 font-mono text-xs"
                  >
                    <span className="text-white">{p.name}</span>
                    <span className="text-slate-300 tabular-nums">
                      {formatRamGb(p.ram_mb)} · {p.cpu}c · {p.disk_gb}G
                    </span>
                    <span className="text-amber-300 tabular-nums">
                      {formatBolts(p.bolts)} BOLTs
                    </span>
                  </div>
                ))}
              </div>

              <div className="divide-y divide-white/[0.06]">
                <div className="bg-[#101624] px-4 py-2.5 font-mono text-xs font-semibold text-sky-300">
                  Paid Dedicated IPv4 Tiers ({paidPlans.length})
                </div>
                {paidPlans.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 px-4 py-2.5 font-mono text-xs"
                  >
                    <span className="text-white">{p.name}</span>
                    <span className="text-slate-300 tabular-nums">
                      {formatRamGb(p.ram_mb)} · {p.cpu}c · {p.disk_gb}G
                    </span>
                    <span className="text-sky-300 tabular-nums">
                      ${p.price_usd}/mo
                    </span>
                  </div>
                ))}
                <div className="px-4 py-3 font-mono text-[11px] text-slate-400">
                  Accepted crypto: USDT, SOL, BTC, LTC, ETH · Custom Windows &amp;
                  Linux ISOs · Zero 72h checks.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
