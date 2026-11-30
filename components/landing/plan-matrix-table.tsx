"use client";

import NumberFlow from "@number-flow/react";
import { ArrowRight, CaretDown } from "@phosphor-icons/react";
import Link from "next/link";
import { type KeyboardEvent, useRef, useState } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn, formatBolts, formatRamGb } from "@/lib/utils";
import {
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  type PaidPlan,
  type PlatformPlan,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

type MatrixMode = "free" | "paid";
type TableFilter = "all" | "free" | "paid";

const FREE_PRESET_GB = [13, 32, 64, 96] as const;

function findFreeIndexByGb(plans: readonly PlatformPlan[], gb: number): number {
  const exact = plans.findIndex((p) => Math.round(p.ram_mb / 1024) === gb);
  if (exact >= 0) return exact;
  let closest = 0;
  let minDiff = Number.POSITIVE_INFINITY;
  plans.forEach((plan, index) => {
    const diff = Math.abs(Math.round(plan.ram_mb / 1024) - gb);
    if (diff < minDiff) {
      minDiff = diff;
      closest = index;
    }
  });
  return closest;
}

function getBoostNote(bolts: number): string {
  if (bolts <= 3000) return "or 1 Boost";
  if (bolts <= 5000) return "or 2 Boosts";
  return "30 day cycle";
}

interface UnifiedTableRow {
  key: string;
  kind: "free" | "paid";
  name: string;
  ramMb: number;
  cpu: number;
  diskGb: number;
  accessLabel: string;
  accessDetail: string;
  ctaLabel: string;
  ctaHref: string;
}

export function PlanMatrixTable() {
  const [mode, setMode] = useState<MatrixMode>("free");
  const [freeIndex, setFreeIndex] = useState<number>(0);
  const [paidIndex, setPaidIndex] = useState<number>(0);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [tableFilter, setTableFilter] = useState<TableFilter>("all");

  const { data } = useVertexCatalog();
  const modeTabRefs = useRef<Record<MatrixMode, HTMLButtonElement | null>>({
    free: null,
    paid: null,
  });

  const freePlans: readonly PlatformPlan[] =
    data.platform_plans.length > 0 ? data.platform_plans : FREE_BOLTS_PLANS;
  const paidPlans: readonly PaidPlan[] =
    data.paid_plans.length > 0 ? data.paid_plans : FALLBACK_PAID_PLANS;

  const safeFreeIndex = Math.min(freeIndex, Math.max(0, freePlans.length - 1));
  const safePaidIndex = Math.min(paidIndex, Math.max(0, paidPlans.length - 1));

  const selectedFree = freePlans[safeFreeIndex] ?? FREE_BOLTS_PLANS[0];
  const selectedPaid = paidPlans[safePaidIndex] ?? FALLBACK_PAID_PLANS[0];

  const activeRamMb =
    mode === "free" ? selectedFree.ram_mb : selectedPaid.ram_mb;
  const activeCpu = mode === "free" ? selectedFree.cpu : selectedPaid.cpu;
  const activeDiskGb =
    mode === "free" ? selectedFree.disk_gb : selectedPaid.disk_gb;
  const activeName = mode === "free" ? selectedFree.name : selectedPaid.name;

  const sliderMax =
    mode === "free"
      ? Math.max(1, freePlans.length - 1)
      : Math.max(1, paidPlans.length - 1);
  const sliderValue = mode === "free" ? safeFreeIndex : safePaidIndex;
  const sliderRatio = sliderMax > 0 ? sliderValue / sliderMax : 0;

  const modeTabs: readonly { id: MatrixMode; label: string }[] = [
    { id: "free", label: "Free (BOLTs)" },
    { id: "paid", label: "Paid (Dedicated IPv4)" },
  ];

  const handleModeKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % modeTabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + modeTabs.length) % modeTabs.length;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      const target = modeTabs[nextIndex];
      setMode(target.id);
      modeTabRefs.current[target.id]?.focus();
    }
  };

  const unifiedRows: UnifiedTableRow[] = [
    ...freePlans.map(
      (plan): UnifiedTableRow => ({
        key: `free-${plan.id}`,
        kind: "free",
        name: plan.name,
        ramMb: plan.ram_mb,
        cpu: plan.cpu,
        diskGb: plan.disk_gb,
        accessLabel: `${formatBolts(plan.bolts)} BOLTs`,
        accessDetail: `${plan.invites} invites`,
        ctaLabel: "Deploy",
        ctaHref: VERTEX_LINKS.panelRegister,
      }),
    ),
    ...paidPlans.map(
      (plan): UnifiedTableRow => ({
        key: `paid-${plan.id}`,
        kind: "paid",
        name: plan.name,
        ramMb: plan.ram_mb,
        cpu: plan.cpu,
        diskGb: plan.disk_gb,
        accessLabel: `$${plan.price_usd} a month`,
        accessDetail: "Dedicated IPv4",
        ctaLabel: "Order",
        ctaHref: VERTEX_LINKS.discord,
      }),
    ),
  ];

  const filteredRows = unifiedRows.filter((row) =>
    tableFilter === "all" ? true : row.kind === tableFilter,
  );

  return (
    <section
      id="plans"
      aria-labelledby="hardware-heading"
      className="relative scroll-mt-24 overflow-x-hidden bg-black py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6">
        <ScrollReveal>
          <div className="max-w-[680px]">
            <p className="caption-4 font-mono text-neutral-400">./hardware</p>
            <h2
              id="hardware-heading"
              className="heading-2 mt-3 max-w-[680px] text-white"
            >
              Real bare metal specs. Scaled to your workload.
            </h2>
          </div>

          {/* Top Control Row: Segmented Switch + Presets */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Pricing mode"
              className="grid w-full grid-cols-2 gap-1 rounded-xl border border-[#272727] bg-[#181818] p-1 sm:inline-flex sm:w-fit"
            >
              {modeTabs.map((tab, index) => {
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      modeTabRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`hardware-mode-tab-${tab.id}`}
                    aria-selected={active}
                    aria-controls="hardware-spec-readout"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setMode(tab.id)}
                    onKeyDown={(e) => handleModeKeyDown(e, index)}
                    className={cn(
                      "button-sm cursor-pointer rounded-lg px-3 py-2 transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                      active
                        ? "bg-white text-black"
                        : "text-neutral-400 hover:text-white",
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* 4 Crisp Preset Buttons */}
            <div
              role="group"
              aria-label="Memory size presets"
              className="flex flex-wrap items-center gap-2"
            >
              {mode === "free"
                ? FREE_PRESET_GB.map((gb) => {
                    const targetIndex = findFreeIndexByGb(freePlans, gb);
                    const isSelected = safeFreeIndex === targetIndex;
                    return (
                      <button
                        key={gb}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setFreeIndex(targetIndex)}
                        className={cn(
                          "button-sm cursor-pointer rounded-lg border px-3 py-2 font-mono tabular-nums transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                          isSelected
                            ? "border-white bg-white text-black"
                            : "border-[#272727] bg-[#181818] text-neutral-300 hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white",
                        )}
                      >
                        {gb} GB
                      </button>
                    );
                  })
                : paidPlans.map((plan, index) => {
                    const isSelected = safePaidIndex === index;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setPaidIndex(index)}
                        className={cn(
                          "button-sm cursor-pointer rounded-lg border px-3 py-2 font-mono tabular-nums transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                          isSelected
                            ? "border-white bg-white text-black"
                            : "border-[#272727] bg-[#181818] text-neutral-300 hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white",
                        )}
                      >
                        {formatRamGb(plan.ram_mb)}
                      </button>
                    );
                  })}
            </div>
          </div>

          {/* Tactile Stepped Range Slider (Flat #272727 Track, Zero Gradients) */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2 caption-4 font-mono tabular-nums text-neutral-400">
              <label htmlFor="hardware-tier-slider" className="text-white">
                {activeName}
              </label>
              <span>
                Size {sliderValue + 1} of{" "}
                {mode === "free" ? freePlans.length : paidPlans.length} ·{" "}
                {formatRamGb(activeRamMb)} DDR4 ECC
              </span>
            </div>

            <div className="relative mt-3 flex h-6 items-center">
              {/* Flat base rail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 h-1 rounded bg-[#272727]"
              />
              {/* GPU-only scaleX fill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 h-1 origin-left rounded bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `scaleX(${sliderRatio})` }}
              />
              <input
                id="hardware-tier-slider"
                type="range"
                min={0}
                max={sliderMax}
                step={1}
                value={sliderValue}
                aria-label={
                  mode === "free"
                    ? "Select free BOLTs memory size"
                    : "Select paid dedicated IPv4 memory size"
                }
                onChange={(e) => {
                  const next = Number(e.target.value);
                  if (mode === "free") {
                    setFreeIndex(next);
                  } else {
                    setPaidIndex(next);
                  }
                }}
                className="relative z-10 h-6 w-full cursor-pointer appearance-none bg-transparent focus-visible:outline-none [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-black [&::-moz-range-thumb]:bg-white [&::-moz-range-track]:bg-transparent [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black [&::-webkit-slider-thumb]:bg-white"
              />
            </div>

            <div className="mt-1 flex items-center justify-between caption-5 font-mono tabular-nums text-neutral-500">
              <span>
                {mode === "free"
                  ? formatRamGb(freePlans[0]?.ram_mb ?? 13312)
                  : formatRamGb(paidPlans[0]?.ram_mb ?? 16384)}
              </span>
              <span>
                {mode === "free"
                  ? formatRamGb(
                      freePlans[freePlans.length - 1]?.ram_mb ?? 98304,
                    )
                  : formatRamGb(
                      paidPlans[paidPlans.length - 1]?.ram_mb ?? 98304,
                    )}
              </span>
            </div>
          </div>

          {/* Heroic Full-Width Spec Readout Separated Strictly by 1px #272727 Hairlines */}
          <div
            role="tabpanel"
            id="hardware-spec-readout"
            aria-labelledby={`hardware-mode-tab-${mode}`}
            className="mt-8 grid grid-cols-1 border-y border-[#272727] md:grid-cols-2"
          >
            {/* Memory */}
            <div className="border-b border-[#272727] py-8 md:border-r md:pr-8">
              <div className="heading-1 font-mono tabular-nums text-white">
                <NumberFlow
                  value={activeRamMb}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />{" "}
                MB
              </div>
              <p className="caption-2 mt-3 font-mono text-neutral-400">
                DDR4 ECC Memory
              </p>
            </div>

            {/* Compute */}
            <div className="border-b border-[#272727] py-8 md:pl-8">
              <div className="heading-1 font-mono tabular-nums text-white">
                <NumberFlow
                  value={activeCpu}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />{" "}
                vCPU
              </div>
              <p className="caption-2 mt-3 font-mono text-neutral-400">
                Bare Metal AMD Ryzen 9 5950X
              </p>
            </div>

            {/* Storage */}
            <div className="border-b border-[#272727] py-8 md:border-b-0 md:border-r md:pr-8">
              <div className="heading-1 font-mono tabular-nums text-white">
                <NumberFlow
                  value={activeDiskGb}
                  locales="en-US"
                  format={{ useGrouping: true }}
                />{" "}
                GB
              </div>
              <p className="caption-2 mt-3 font-mono text-neutral-400">
                NVMe Gen4 Storage
              </p>
            </div>

            {/* Cost / Requirement */}
            <div className="py-8 md:pl-8">
              {mode === "free" ? (
                <>
                  <div className="heading-1 font-mono tabular-nums text-white">
                    <NumberFlow
                      value={selectedFree.bolts}
                      locales="en-US"
                      format={{ useGrouping: true }}
                    />{" "}
                    BOLTs
                  </div>
                  <p className="caption-2 mt-3 font-mono tabular-nums text-neutral-400">
                    {selectedFree.invites} Discord invites ·{" "}
                    {getBoostNote(selectedFree.bolts)}
                  </p>
                </>
              ) : (
                <>
                  <div className="heading-1 font-mono tabular-nums text-white">
                    $
                    <NumberFlow
                      value={selectedPaid.price_usd}
                      locales="en-US"
                      format={{ useGrouping: true }}
                    />{" "}
                    <span className="title-1 font-mono text-neutral-400">
                      a month
                    </span>
                  </div>
                  <p className="caption-2 mt-3 font-mono text-neutral-400">
                    Dedicated IPv4 · BTC, ETH, SOL, USDT, LTC
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Action + Expandable Drawer Row */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="all-plans-drawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="button-sm inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#272727] bg-[#181818] px-3 py-2 text-white transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <span>
                {drawerOpen
                  ? "Hide full tier table"
                  : `View all ${freePlans.length} free sizes & ${paidPlans.length} paid tiers`}
              </span>
              <CaretDown
                className={cn(
                  "h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  drawerOpen && "rotate-180",
                )}
                weight="regular"
                aria-hidden="true"
              />
            </button>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/plans"
                className="caption-1 text-neutral-400 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Full plan explorer
              </Link>
              <a
                href={
                  mode === "free"
                    ? VERTEX_LINKS.panelRegister
                    : VERTEX_LINKS.discord
                }
                target="_blank"
                rel="noopener noreferrer"
                className="button-md inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-black transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span>
                  {mode === "free"
                    ? `Deploy ${activeName}`
                    : `Order ${activeName}`}
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0"
                  weight="regular"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Expandable Filterable Mono Table (Single Responsive DOM Per Row) */}
          {drawerOpen && (
            <div
              id="all-plans-drawer"
              className="mt-8 overflow-hidden rounded-2xl border border-[#272727] bg-[#181818]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#272727] px-4 py-4 sm:px-6">
                <p className="caption-3 font-mono text-neutral-300">
                  Complete catalog ({filteredRows.length} tiers)
                </p>

                <div
                  role="group"
                  aria-label="Filter catalog tiers"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#272727] bg-black p-1"
                >
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "free", label: "Free" },
                      { id: "paid", label: "Paid" },
                    ] as const
                  ).map((item) => {
                    const active = tableFilter === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTableFilter(item.id)}
                        className={cn(
                          "button-xsm cursor-pointer rounded-lg px-3 py-1 transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                          active
                            ? "bg-white text-black"
                            : "text-neutral-400 hover:text-white",
                        )}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Desktop Column Labels */}
              <div
                aria-hidden="true"
                className="hidden border-b border-[#272727] bg-black px-6 py-3 caption-4 font-mono text-neutral-500 md:grid md:grid-cols-[1.5fr_0.9fr_0.8fr_0.9fr_1.4fr_auto] md:items-center md:gap-4"
              >
                <span>Plan</span>
                <span>Memory</span>
                <span>Compute</span>
                <span>Storage</span>
                <span>Access</span>
                <span className="text-right">Action</span>
              </div>

              {/* Rows */}
              <div className="divide-y divide-[#272727]">
                {filteredRows.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-2 items-center gap-x-4 gap-y-3 px-4 py-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F] sm:px-6 md:grid-cols-[1.5fr_0.9fr_0.8fr_0.9fr_1.4fr_auto] md:gap-4"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="title-4 text-white">{row.name}</span>
                      <span className="caption-5 rounded border border-[#272727] bg-black px-2 py-0.5 font-mono text-neutral-400">
                        {row.kind === "free" ? "Free" : "Paid"}
                      </span>
                    </div>

                    <div className="justify-self-end md:order-last">
                      <a
                        href={row.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button-sm inline-flex items-center gap-1 rounded-lg px-2 py-1 text-white transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-neutral-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                      >
                        <span>{row.ctaLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 text-neutral-400"
                          weight="regular"
                          aria-hidden="true"
                        />
                      </a>
                    </div>

                    <div>
                      <span className="caption-5 block text-neutral-500 md:hidden">
                        Memory
                      </span>
                      <span className="caption-3 font-mono tabular-nums text-white">
                        {formatRamGb(row.ramMb)}
                      </span>
                    </div>

                    <div>
                      <span className="caption-5 block text-neutral-500 md:hidden">
                        Compute
                      </span>
                      <span className="caption-4 font-mono tabular-nums text-neutral-300">
                        {row.cpu} vCPU
                      </span>
                    </div>

                    <div>
                      <span className="caption-5 block text-neutral-500 md:hidden">
                        Storage
                      </span>
                      <span className="caption-4 font-mono tabular-nums text-neutral-300">
                        {row.diskGb} GB NVMe
                      </span>
                    </div>

                    <div>
                      <span className="caption-5 block text-neutral-500 md:hidden">
                        Access
                      </span>
                      <span className="caption-4 inline-flex flex-wrap items-center gap-2 font-mono tabular-nums">
                        <span className="text-white">{row.accessLabel}</span>
                        <span className="text-neutral-400">
                          · {row.accessDetail}
                        </span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
