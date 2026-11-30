"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { type KeyboardEvent, useRef, useState } from "react";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn, formatBolts, formatRamGb } from "@/lib/utils";
import {
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

type MatrixMode = "free" | "paid";

export function PlanMatrixTable() {
  const [mode, setMode] = useState<MatrixMode>("free");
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

  const tabs: readonly { id: MatrixMode; label: string }[] = [
    { id: "free", label: `Free · BOLTs (${freePlans.length})` },
    { id: "paid", label: `Paid · IPv4 (${paidPlans.length})` },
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
      className="border-t border-white/[0.08] bg-black py-14 sm:py-20"
    >
      <div className="container-page">
        {/* Header + Cobalt Switch */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="plan-matrix-heading"
              className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl"
            >
              Plan specifications
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base">
              All instances run on bare-metal AMD Ryzen 9 5950X nodes with DDR4
              ECC memory and NVMe Gen4 storage.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Plan tier category"
            className="relative inline-flex w-fit rounded-xl border border-white/[0.1] bg-[#090b10] p-1"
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
                    "relative z-10 flex h-9 cursor-pointer items-center rounded-xl px-4 text-xs font-medium tabular-nums transition-colors duration-200",
                    active
                      ? "font-semibold text-white"
                      : "text-neutral-400 hover:text-neutral-200",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="planMatrixSwitch"
                      transition={springTransition}
                      className="absolute inset-0 -z-10 rounded-xl border border-blue-400/50 bg-gradient-to-t from-blue-500 to-blue-600 shadow-lg shadow-blue-900/45"
                    />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Table & Connected Reseller Row */}
        <div className="panel-surface mt-8 overflow-hidden rounded-2xl border-t-blue-500/35">
          <div
            role="tabpanel"
            id={`plan-matrix-panel-${mode}`}
            aria-labelledby={`plan-matrix-tab-${mode}`}
          >
            {mode === "free" ? (
              <>
                {/* Desktop Table */}
                <div className="hidden md:block">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-white/[0.08] text-xs font-medium text-neutral-400">
                        <th scope="col" className="px-6 py-3.5">
                          Plan
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          RAM
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          CPU
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          Storage
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          Requirement
                        </th>
                        <th scope="col" className="px-6 py-3.5 text-right">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.08] text-sm">
                      {freePlans.map((plan) => (
                        <tr
                          key={plan.id}
                          className="group relative h-14 transition-colors duration-150 hover:bg-white/[0.02]"
                        >
                          <td className="relative px-6 py-3 align-middle font-medium text-white">
                            <span
                              className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-blue-500 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                              aria-hidden="true"
                            />
                            {plan.name}
                          </td>
                          <td className="px-4 py-3 align-middle font-mono text-xs font-medium tabular-nums text-white">
                            {formatRamGb(plan.ram_mb)}
                          </td>
                          <td className="px-4 py-3 align-middle font-mono text-xs tabular-nums text-neutral-300">
                            {plan.cpu} vCPU
                          </td>
                          <td className="px-4 py-3 align-middle font-mono text-xs tabular-nums text-neutral-300">
                            {plan.disk_gb} GB NVMe
                          </td>
                          <td className="px-4 py-3 align-middle">
                            <span className="inline-flex items-center gap-2 font-mono text-xs tabular-nums">
                              <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                                <BoltMark className="h-3.5 w-3.5" />
                                <span>{formatBolts(plan.bolts)} BOLTs</span>
                              </span>
                              <span className="text-neutral-500">
                                ({plan.invites} invites)
                              </span>
                            </span>
                          </td>
                          <td className="px-6 py-3 text-right align-middle">
                            <a
                              href={VERTEX_LINKS.panel}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-medium text-neutral-300 transition-colors hover:text-blue-400"
                            >
                              Deploy
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Stacked Rows */}
                <div className="divide-y divide-white/[0.08] md:hidden">
                  {freePlans.map((plan) => (
                    <div key={plan.id} className="space-y-1.5 px-5 py-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-white">
                          {plan.name}
                        </span>
                        <a
                          href={VERTEX_LINKS.panel}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                        >
                          Deploy
                        </a>
                      </div>
                      <div className="font-mono text-xs tabular-nums text-neutral-300">
                        {formatRamGb(plan.ram_mb)} · {plan.cpu} vCPU ·{" "}
                        {plan.disk_gb} GB NVMe
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums">
                        <BoltMark className="h-3.5 w-3.5 text-amber-400" />
                        <span className="font-semibold text-amber-400">
                          {formatBolts(plan.bolts)} BOLTs
                        </span>
                        <span className="text-neutral-500">
                          ({plan.invites} invites)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden md:block">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-white/[0.08] text-xs font-medium text-neutral-400">
                        <th scope="col" className="px-6 py-3.5">
                          Plan
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          RAM
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          CPU
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          Storage
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          Price
                        </th>
                        <th scope="col" className="px-6 py-3.5 text-right">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.08] text-sm">
                      {paidPlans.map((plan) => (
                        <tr
                          key={plan.id}
                          className="group relative h-14 transition-colors duration-150 hover:bg-white/[0.02]"
                        >
                          <td className="relative px-6 py-3 align-middle font-medium text-white">
                            <span
                              className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-blue-500 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                              aria-hidden="true"
                            />
                            {plan.name}
                          </td>
                          <td className="px-4 py-3 align-middle font-mono text-xs font-medium tabular-nums text-white">
                            {formatRamGb(plan.ram_mb)}
                          </td>
                          <td className="px-4 py-3 align-middle font-mono text-xs tabular-nums text-neutral-300">
                            {plan.cpu} vCPU
                          </td>
                          <td className="px-4 py-3 align-middle font-mono text-xs tabular-nums text-neutral-300">
                            {plan.disk_gb} GB NVMe
                          </td>
                          <td className="px-4 py-3 align-middle font-mono text-xs font-semibold tabular-nums text-white">
                            ${plan.price_usd}/mo
                          </td>
                          <td className="px-6 py-3 text-right align-middle">
                            <a
                              href={VERTEX_LINKS.discord}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-medium text-neutral-300 transition-colors hover:text-blue-400"
                            >
                              Order via Discord
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Stacked Rows */}
                <div className="divide-y divide-white/[0.08] md:hidden">
                  {paidPlans.map((plan) => (
                    <div key={plan.id} className="space-y-1.5 px-5 py-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-white">
                          {plan.name}
                        </span>
                        <a
                          href={VERTEX_LINKS.discord}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                        >
                          Order via Discord
                        </a>
                      </div>
                      <div className="font-mono text-xs tabular-nums text-neutral-300">
                        {formatRamGb(plan.ram_mb)} · {plan.cpu} vCPU ·{" "}
                        {plan.disk_gb} GB NVMe
                      </div>
                      <div className="font-mono text-xs font-semibold tabular-nums text-white">
                        ${plan.price_usd}/mo · Dedicated public IPv4
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Attached Policy Note + Reseller Row via Shared Hairline Dividers */}
          <div className="border-t border-white/[0.08] px-5 py-3.5 text-xs leading-relaxed text-neutral-400 sm:px-6">
            {mode === "free"
              ? "Free BOLTs tiers: Linux KVM, max 2 active VMs per account, 72-hour activity check, and 30-day BOLTs renewal."
              : "Paid IPv4 tiers: dedicated public IPv4, Linux or Windows custom ISOs, exempt from 72-hour checks, crypto settlement (BTC, ETH, SOL, USDT, LTC)."}
          </div>

          <div className="flex flex-col gap-3 border-t border-white/[0.08] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-white">
                Reseller program
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-neutral-400">
                Zero-cost partner ($0 upfront, up to 30% markup) or prepaid
                wholesale capacity with NOWPayments and Maxelpay crypto
                checkout.
              </p>
            </div>
            <Link
              href="/resellers"
              className="shrink-0 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              Explore reseller program
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
