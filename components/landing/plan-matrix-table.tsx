"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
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

  return (
    <section
      id="plans"
      aria-labelledby="plan-matrix-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Header + Cobalt Spring Switch */}
      <div
        data-reveal=""
        className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
      >
        <div className="max-w-2xl">
          <h2
            id="plan-matrix-heading"
            className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
          >
            Every plan, side by side.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-400">
            All tiers run on bare-metal AMD Ryzen 9 5950X with DDR4 ECC memory
            and NVMe Gen4 storage.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Plan tier category"
          className="relative inline-flex w-fit rounded-full border border-white/[0.08] bg-[#0d0e11] p-1"
        >
          {tabs.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={cn(
                  "relative z-10 flex h-9 cursor-pointer items-center rounded-full px-4 text-xs font-medium tabular-nums transition-colors duration-200",
                  active
                    ? "font-semibold text-white"
                    : "text-neutral-400 hover:text-neutral-200",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="planMatrixSwitch"
                    transition={springTransition}
                    className="absolute inset-0 -z-10 rounded-full border border-blue-400/60 bg-gradient-to-t from-blue-600 to-blue-500"
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean Vertex Panel Table */}
      <div
        data-reveal="fade"
        className="mt-10 overflow-hidden rounded-2xl border border-white/[0.08] border-t-blue-500/35 bg-[#0d0e11]"
      >
        <div className="overflow-x-auto">
          {mode === "free" ? (
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs font-medium text-neutral-400">
                  <th scope="col" className="px-5 py-3.5 sm:px-6">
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
                  <th scope="col" className="px-5 py-3.5 text-right sm:px-6">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {freePlans.map((plan) => (
                  <tr
                    key={plan.id}
                    className="group relative h-14 transition-colors duration-150 hover:bg-white/[0.03]"
                  >
                    <td className="relative px-5 py-3 align-middle font-medium text-white sm:px-6">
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
                      {plan.cpu} cores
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
                    <td className="px-5 py-3 text-right align-middle sm:px-6">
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
          ) : (
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs font-medium text-neutral-400">
                  <th scope="col" className="px-5 py-3.5 sm:px-6">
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
                  <th scope="col" className="px-5 py-3.5 text-right sm:px-6">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {paidPlans.map((plan) => (
                  <tr
                    key={plan.id}
                    className="group relative h-14 transition-colors duration-150 hover:bg-white/[0.03]"
                  >
                    <td className="relative px-5 py-3 align-middle font-medium text-white sm:px-6">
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
                      {plan.cpu} cores
                    </td>
                    <td className="px-4 py-3 align-middle font-mono text-xs tabular-nums text-neutral-300">
                      {plan.disk_gb} GB NVMe
                    </td>
                    <td className="px-4 py-3 align-middle font-mono text-xs font-semibold tabular-nums text-white">
                      ${plan.price_usd}/mo
                    </td>
                    <td className="px-5 py-3 text-right align-middle sm:px-6">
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
          )}
        </div>
      </div>

      {/* Quiet 2-Line Transparent Policy Footnote + Subpage Links */}
      <div
        data-reveal=""
        className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="max-w-3xl space-y-1 text-xs leading-relaxed text-neutral-400">
          <p>
            Free BOLTs tiers: Linux KVM, max 2 active VMs, 72h activity check,
            and 30-day BOLTs renewal.
          </p>
          <p>
            Paid IPv4 tiers: dedicated public IPv4, Linux or Windows custom
            ISOs, zero 72h checks, crypto checkout.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-5 text-xs font-medium">
          <Link
            href="/plans"
            className="text-neutral-300 transition-colors hover:text-blue-400"
          >
            Compare all plans
          </Link>
          <Link
            href="/status"
            className="text-neutral-300 transition-colors hover:text-blue-400"
          >
            Live node status
          </Link>
        </div>
      </div>

      {/* Compact Connected Reseller Strip */}
      <div
        data-reveal=""
        className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-neutral-900/50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-white">
            Want to sell Vertex KVM under your own brand?
          </p>
          <p className="mt-1 text-xs leading-relaxed text-neutral-400">
            Zero-cost partner ($0 upfront, up to 30% markup) or prepaid
            wholesale with NOWPayments crypto checkout.
          </p>
        </div>

        <Link
          href="/resellers"
          className="shrink-0 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
        >
          Explore reseller program
        </Link>
      </div>
    </section>
  );
}
