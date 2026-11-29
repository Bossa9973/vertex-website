"use client";

import { CheckIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { formatBolts, formatRamGb } from "@/lib/utils";
import {
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  PAID_VPS_CONFIG,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

export function DeployPaths() {
  const { data, source } = useVertexCatalog();

  const freePlans =
    data.platform_plans.length > 0 ? data.platform_plans : [...FREE_BOLTS_PLANS];

  // Pick 4 representative tiers across the 10-plan spectrum (Nano, Medium, XL, Enterprise)
  const spotlightIndices = [0, 4, 6, freePlans.length - 1];
  const freeSpotlights = Array.from(
    new Set(
      spotlightIndices
        .filter((idx) => idx >= 0 && idx < freePlans.length)
        .map((idx) => freePlans[idx]),
    ),
  );

  const paidPreview = (
    data.paid_plans.length > 0 ? data.paid_plans : [...FALLBACK_PAID_PLANS]
  ).slice(0, 4);

  return (
    <section
      aria-labelledby="deploy-paths-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="container-page">
        {/* Section Header */}
        <div className="max-w-2xl" data-reveal="">
          <p className="text-sm font-medium text-accent">
            Compute architecture
          </p>
          <h2
            id="deploy-paths-heading"
            className="mt-2.5 text-headline font-semibold text-text"
          >
            Two ways to deploy bare-metal Ryzen 9 KVM.
          </h2>
          <p className="mt-4 text-lede text-muted">
            Start free with community-earned BOLTs on full Linux KVM instances, or
            provision unmetered dedicated public IPv4 servers with zero renewal timers.
          </p>
        </div>

        {/* Side-by-side comparison cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* LEFT: Free BOLTs KVM VPS */}
          <article
            data-reveal="fade"
            className="plate-card relative flex flex-col justify-between overflow-hidden border-t-blue-500/30 p-6 sm:p-8"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-bolts">
                  <BoltMark className="h-3.5 w-3.5" />
                  <span>Free / BOLTs Economy</span>
                </span>
                <span className="font-mono text-xs tabular-nums text-muted">
                  10 Tiers / Up to 96 GB DDR4
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-text sm:text-3xl">
                Free BOLTs KVM VPS
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Earn non-transferable BOLTs via Discord invites, boosts, chat quests,
                and 2x events to run high-RAM Linux KVM virtual servers on AMD Ryzen 9
                5950X nodes with zero credit card required.
              </p>

              {/* Tier Range Mini-Table with 2px Cobalt Left-Edge Hover Bar */}
              <div className="mt-6 overflow-hidden rounded-row border border-line bg-surface/75">
                <div className="grid grid-cols-[1.2fr_1fr_1fr_auto] gap-2 border-b border-line px-4 py-2.5 text-xs font-medium text-faint">
                  <span>Tier</span>
                  <span>Compute</span>
                  <span>Storage</span>
                  <span className="text-right">Cost</span>
                </div>
                <ul className="divide-y divide-line">
                  {freeSpotlights.map((plan) => (
                    <li
                      key={plan.id}
                      className="group relative grid grid-cols-[1.2fr_1fr_1fr_auto] items-center gap-2 px-4 py-3 text-sm transition-colors hover:bg-white/[0.04]"
                    >
                      <span
                        className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-blue-500 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-text">{plan.name}</span>
                      <span className="font-mono text-xs tabular-nums text-muted">
                        {plan.cpu}C / {formatRamGb(plan.ram_mb)}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-muted">
                        {plan.disk_gb} GB NVMe
                      </span>
                      <span className="inline-flex items-center justify-end gap-1 font-mono text-xs font-semibold tabular-nums text-bolts">
                        <BoltMark className="h-3 w-3" />
                        <span>{formatBolts(plan.bolts)}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-bolts"
                    aria-hidden="true"
                  />
                  <span>
                    Linux KVM (Ubuntu, Debian, Alpine, Arch, AlmaLinux) + nested VM/LXC support
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-bolts"
                    aria-hidden="true"
                  />
                  <span>
                    Zero-IPv4 access via sish (
                    <code className="font-mono text-xs text-text">
                      {VERTEX_LINKS.sshHost}
                    </code>
                    ), tmate, sshx, noVNC &amp; Cloudflare Tunnels
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-bolts"
                    aria-hidden="true"
                  />
                  <span>
                    Sustained by 30-day BOLTs renewal &amp; 72-hour Shrinkme.io + Turnstile activity checks
                  </span>
                </li>
              </ul>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <Link
                href="/plans"
                className="panel-cta inline-flex h-11 items-center px-5 text-sm font-semibold transition-all hover:brightness-110"
              >
                Compare All 10 Free Plans
              </Link>
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-btn-secondary inline-flex h-11 items-center px-4 text-sm font-medium transition-colors hover:border-line-strong hover:bg-raised"
              >
                Deploy on Panel
              </a>
            </div>
          </article>

          {/* RIGHT: Paid Dedicated-IPv4 KVM VPS */}
          <article
            data-reveal="fade"
            style={{ "--delay": "90ms" } as CSSProperties}
            className="plate-card relative flex flex-col justify-between overflow-hidden border-line-strong border-t-blue-500/35 p-6 sm:p-8"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-accent">
                  Paid / Dedicated Public IPv4
                </span>
                <span className="font-mono text-xs text-muted">
                  {source === "live" && data.paid_plans.length > 0
                    ? "Live Catalog Tiers"
                    : "Crypto-First Settlement"}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-text sm:text-3xl">
                Paid Dedicated-IPv4 VPS
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {PAID_VPS_CONFIG.subheadline} Supports both Linux and Windows custom
                ISOs with full direct port control and priority host placement.
              </p>

              {/* Live Paid Plans Preview with 2px Cobalt Left-Edge Hover Bar */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {paidPreview.map((plan) => (
                  <div
                    key={plan.id}
                    className="group relative overflow-hidden rounded-row border border-line bg-surface/80 p-3.5 transition-colors hover:border-line-strong hover:bg-white/[0.04]"
                  >
                    <span
                      className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-blue-500 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-text">
                        {plan.name}
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums text-accent">
                        ${plan.price_usd}/mo
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-xs tabular-nums text-muted">
                      {plan.cpu} vCPU / {formatRamGb(plan.ram_mb)} / {plan.disk_gb} GB NVMe
                    </p>
                  </div>
                ))}
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-text">
                      Zero 72-hour checks
                    </strong>{" "}
                    and zero ad-unlock gates — unmetered 24/7 uptime
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Full{" "}
                    <strong className="font-medium text-text">
                      Windows &amp; Linux
                    </strong>{" "}
                    support with custom ISO mounts and dedicated public IPv4
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Provisioned via Discord sales tickets with crypto settlement:{" "}
                    <span className="font-mono text-xs text-text">
                      {PAID_VPS_CONFIG.paymentCoins.join(", ")}
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <a
                href={VERTEX_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-cta inline-flex h-11 items-center px-5 text-sm font-semibold transition-all hover:brightness-110"
              >
                Order via Discord Ticket
              </a>
              <Link
                href="/plans#compare"
                className="panel-btn-secondary inline-flex h-11 items-center px-4 text-sm font-medium transition-colors hover:border-line-strong hover:bg-raised"
              >
                Compare Free vs Paid
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
