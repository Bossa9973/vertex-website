"use client";

import { ArrowRight, CaretDown, CaretUp } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { type KeyboardEvent, useRef, useState } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn, formatBolts, formatRamGb } from "@/lib/utils";
import {
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  type PlatformPlan,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

type MatrixMode = "free" | "paid";

const FLAGSHIP_PLAN_IDS = [1, 5, 8, 10] as const;

function selectFlagshipPlans(plans: readonly PlatformPlan[]): PlatformPlan[] {
  const byId = FLAGSHIP_PLAN_IDS.map((id) =>
    plans.find((plan) => plan.id === id),
  ).filter((plan): plan is PlatformPlan => Boolean(plan));

  if (byId.length === 4) {
    return byId;
  }

  const targetGb = [13, 32, 64, 96];
  const byRam = targetGb
    .map((gb) => plans.find((plan) => Math.round(plan.ram_mb / 1024) === gb))
    .filter((plan): plan is PlatformPlan => Boolean(plan));

  if (byRam.length === 4) {
    return byRam;
  }

  return plans.slice(0, 4);
}

export function PlanMatrixTable() {
  const [mode, setMode] = useState<MatrixMode>("free");
  const [showAllFree, setShowAllFree] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { data } = useVertexCatalog();
  const tabRefs = useRef<Record<MatrixMode, HTMLButtonElement | null>>({
    free: null,
    paid: null,
  });

  const freePlans =
    data.platform_plans.length > 0 ? data.platform_plans : [...FREE_BOLTS_PLANS];
  const paidPlans =
    data.paid_plans.length > 0 ? data.paid_plans : [...FALLBACK_PAID_PLANS];

  const visibleFreePlans = showAllFree
    ? freePlans
    : selectFlagshipPlans(freePlans);

  const tabs: readonly { id: MatrixMode; label: string }[] = [
    { id: "free", label: `Free BOLTs (${freePlans.length})` },
    { id: "paid", label: `Paid Dedicated IPv4 · from $14 a month` },
  ];

  const springTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 400, damping: 30, mass: 0.8 };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = tabs[nextIndex];
      setMode(target.id);
      tabRefs.current[target.id]?.focus();
    }
  };

  return (
    <section
      id="plans"
      aria-labelledby="plan-matrix-heading"
      className="bg-black py-16 sm:py-20"
    >
      <div className="container-page">
        <ScrollReveal>
          {/* Header + Cobalt Switch */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="plan-matrix-heading"
                className="heading-2 text-white"
              >
                Plan specifications
              </h2>
              <p className="mt-3 body-3 text-neutral-400">
                All instances run on bare metal AMD Ryzen 9 5950X nodes with
                DDR4 ECC memory and NVMe Gen4 storage.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Plan tier category"
              className="relative flex w-full flex-col gap-2 rounded-2xl border border-white/[0.1] bg-[#090b10] p-2 sm:inline-flex sm:w-fit sm:flex-row"
            >
              {tabs.map((tab, index) => {
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`plan-matrix-tab-${tab.id}`}
                    aria-selected={active}
                    aria-controls={`plan-matrix-panel-${tab.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setMode(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={cn(
                      "relative z-10 flex cursor-pointer items-center justify-center rounded-lg px-3 py-2 button-md tabular-nums transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                      active
                        ? "font-semibold text-white"
                        : "text-neutral-400 hover:text-neutral-200",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="planMatrixSwitch"
                        transition={springTransition}
                        className="absolute inset-0 -z-10 rounded-lg border border-blue-400/50 bg-gradient-to-t from-blue-500 to-blue-600 shadow-lg shadow-blue-900/45"
                      />
                    )}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Single Responsive DOM Matrix Container */}
          <div className="panel-surface mt-8 rounded-2xl p-2">
            <div
              role="tabpanel"
              id={`plan-matrix-panel-${mode}`}
              aria-labelledby={`plan-matrix-tab-${mode}`}
              className="flex flex-col gap-2"
            >
              {/* Desktop Column Labels */}
              <div
                aria-hidden="true"
                className="hidden px-4 py-2 caption-3 text-neutral-400 md:grid md:grid-cols-[1.45fr_0.85fr_0.85fr_1fr_1.45fr_auto] md:items-center md:gap-4"
              >
                <span>Plan</span>
                <span>Memory</span>
                <span>Compute</span>
                <span>Storage</span>
                <span>{mode === "free" ? "Requirement" : "Price"}</span>
                <span className="text-right">Action</span>
              </div>

              {/* Plan Rows — Single DOM representation for desktop & mobile */}
              {mode === "free"
                ? visibleFreePlans.map((plan) => (
                    <div
                      key={plan.id}
                      className="grid grid-cols-2 items-center gap-x-4 gap-y-3 rounded-lg border border-white/[0.08] bg-[#090b10]/90 p-4 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.16] hover:bg-[#0e1118] md:grid-cols-[1.45fr_0.85fr_0.85fr_1fr_1.45fr_auto] md:gap-4"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="title-4 text-white">{plan.name}</span>
                        {plan.popular && (
                          <span className="rounded-lg border border-blue-400/35 bg-blue-500/15 px-2 py-0.5 caption-4 font-mono text-blue-300">
                            Popular
                          </span>
                        )}
                      </div>

                      <div className="justify-self-end md:order-last">
                        <a
                          href={VERTEX_LINKS.panel}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 button-sm text-blue-400 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-blue-300 active:scale-[0.98]"
                        >
                          <span>Deploy</span>
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      <div>
                        <span className="block caption-4 text-neutral-500 md:hidden">
                          Memory
                        </span>
                        <span className="caption-3 font-mono font-semibold tabular-nums text-white">
                          {formatRamGb(plan.ram_mb)}
                        </span>
                      </div>

                      <div>
                        <span className="block caption-4 text-neutral-500 md:hidden">
                          Compute
                        </span>
                        <span className="caption-4 font-mono tabular-nums text-neutral-300">
                          {plan.cpu} vCPU
                        </span>
                      </div>

                      <div>
                        <span className="block caption-4 text-neutral-500 md:hidden">
                          Storage
                        </span>
                        <span className="caption-4 font-mono tabular-nums text-neutral-300">
                          {plan.disk_gb} GB NVMe
                        </span>
                      </div>

                      <div>
                        <span className="block caption-4 text-neutral-500 md:hidden">
                          Requirement
                        </span>
                        <span className="inline-flex flex-wrap items-center gap-2 font-mono caption-4 tabular-nums">
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                            <BoltMark className="h-3.5 w-3.5" />
                            <span>{formatBolts(plan.bolts)} BOLTs</span>
                          </span>
                          <span className="text-neutral-500">
                            {plan.invites} invites
                          </span>
                        </span>
                      </div>
                    </div>
                  ))
                : paidPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className="grid grid-cols-2 items-center gap-x-4 gap-y-3 rounded-lg border border-white/[0.08] bg-[#090b10]/90 p-4 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.16] hover:bg-[#0e1118] md:grid-cols-[1.45fr_0.85fr_0.85fr_1fr_1.45fr_auto] md:gap-4"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="title-4 text-white">{plan.name}</span>
                      </div>

                      <div className="justify-self-end md:order-last">
                        <a
                          href={VERTEX_LINKS.discord}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 button-sm text-blue-400 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-blue-300 active:scale-[0.98]"
                        >
                          <span>Order on Discord</span>
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      <div>
                        <span className="block caption-4 text-neutral-500 md:hidden">
                          Memory
                        </span>
                        <span className="caption-3 font-mono font-semibold tabular-nums text-white">
                          {formatRamGb(plan.ram_mb)}
                        </span>
                      </div>

                      <div>
                        <span className="block caption-4 text-neutral-500 md:hidden">
                          Compute
                        </span>
                        <span className="caption-4 font-mono tabular-nums text-neutral-300">
                          {plan.cpu} vCPU
                        </span>
                      </div>

                      <div>
                        <span className="block caption-4 text-neutral-500 md:hidden">
                          Storage
                        </span>
                        <span className="caption-4 font-mono tabular-nums text-neutral-300">
                          {plan.disk_gb} GB NVMe
                        </span>
                      </div>

                      <div>
                        <span className="block caption-4 text-neutral-500 md:hidden">
                          Price
                        </span>
                        <span className="font-mono caption-3 font-semibold tabular-nums text-white">
                          ${plan.price_usd} a month
                        </span>
                      </div>
                    </div>
                  ))}

              {/* Expandable Toggle for Free Tiers */}
              {mode === "free" && freePlans.length > 4 && (
                <div className="flex justify-center py-2">
                  <button
                    type="button"
                    aria-expanded={showAllFree}
                    onClick={() => setShowAllFree((prev) => !prev)}
                    className="panel-btn-secondary inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 button-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/25 hover:text-white active:scale-[0.98]"
                  >
                    <span>
                      {showAllFree
                        ? "Show 4 flagship tiers"
                        : `Show all ${freePlans.length} tiers`}
                    </span>
                    {showAllFree ? (
                      <CaretUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <CaretDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              )}

              {/* Policy Note Well */}
              <div className="panel-well rounded-lg p-4 body-6 text-neutral-400">
                {mode === "free"
                  ? "Free BOLTs tiers include Linux KVM, up to 2 active VMs per account, a 72 hour activity check, and a 30 day BOLTs renewal cycle."
                  : "Paid IPv4 tiers include a dedicated public IPv4 address, Linux or Windows custom ISOs, zero 72 hour checks, and crypto settlement in BTC, ETH, SOL, USDT, and LTC."}
              </div>
            </div>
          </div>

          {/* Subtle Reseller Link Underneath */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
            <p className="caption-2 text-neutral-400">
              Start with $0 upfront or prepaid wholesale capacity with automated
              Proxmox provisioning.
            </p>
            <Link
              href="/resellers"
              className="inline-flex items-center gap-1.5 rounded-lg button-sm text-blue-400 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-blue-300 active:scale-[0.98]"
            >
              <span>Running a hosting brand? Explore White Label Resellers</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
