"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Coins,
  Globe,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useVertexCatalog } from "@/lib/catalog-client";
import { formatBolts, formatRamGb } from "@/lib/utils";
import {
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

  const paidPreview = data.paid_plans.slice(0, 4);

  return (
    <section
      aria-labelledby="deploy-paths-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="container-page">
        {/* Section Header */}
        <div className="max-w-2xl" data-reveal="">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Compute Architecture
          </p>
          <h2
            id="deploy-paths-heading"
            className="mt-3 text-headline font-semibold text-text"
          >
            Two ways to deploy bare-metal Ryzen 9 KVM.
          </h2>
          <p className="mt-4 text-lede text-muted">
            Start free with community-earned BOLTs on full Linux KVM instances, or
            unlock unmetered dedicated public IPv4 servers with zero renewal timers.
          </p>
        </div>

        {/* Side-by-side comparison cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* LEFT: Free BOLTs KVM VPS */}
          <article
            data-reveal="fade"
            className="plate-card flex flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-capsule border border-bolts/30 bg-bolts-soft px-3 py-1 font-mono text-xs font-semibold text-bolts">
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  Free · BOLTs Economy
                </span>
                <span className="font-mono text-xs text-muted">
                  10 Tiers · Up to 96 GB DDR4
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-text sm:text-3xl">
                Free BOLTs KVM VPS
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Earn non-transferable BOLTs via Discord invites, boosts, chat quests,
                and 2× events to run high-RAM Linux KVM virtual servers on AMD Ryzen 9
                5950X nodes with zero credit card required.
              </p>

              {/* Tier Range Mini-Table */}
              <div className="mt-6 overflow-hidden rounded-row border border-line bg-surface/70">
                <div className="grid grid-cols-[1.2fr_1fr_1fr_auto] gap-2 border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-faint">
                  <span>Tier</span>
                  <span>Compute</span>
                  <span>Storage</span>
                  <span className="text-right">Cost</span>
                </div>
                <ul className="divide-y divide-line">
                  {freeSpotlights.map((plan) => (
                    <li
                      key={plan.id}
                      className="grid grid-cols-[1.2fr_1fr_1fr_auto] items-center gap-2 px-4 py-3 text-sm"
                    >
                      <span className="font-semibold text-text">{plan.name}</span>
                      <span className="font-mono text-xs text-muted">
                        {plan.cpu}C · {formatRamGb(plan.ram_mb)}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {plan.disk_gb} GB NVMe
                      </span>
                      <span className="text-right font-mono text-xs font-semibold text-bolts">
                        {formatBolts(plan.bolts)} BOLTs
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-bolts" aria-hidden="true" />
                  <span>
                    Linux KVM (Ubuntu, Debian, Alpine, Arch, AlmaLinux) + nested VM/LXC support
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-bolts" aria-hidden="true" />
                  <span>
                    Zero-IPv4 access via sish (<code className="font-mono text-xs text-text">ssh.vertexnodes.top</code>), tmate, sshx, noVNC &amp; Cloudflare Tunnels
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-bolts" aria-hidden="true" />
                  <span>
                    Sustained by 30-day BOLTs renewal &amp; 72-hour Shrinkme.io + Turnstile activity checks
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <Link
                href="/plans"
                className="inline-flex h-11 items-center gap-2 rounded-capsule bg-lit px-5 text-sm font-semibold text-on-lit transition-opacity hover:opacity-90"
              >
                <span>Compare All 10 Free Plans</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-capsule border border-line bg-surface px-4 text-sm font-medium text-text transition-colors hover:border-line-strong hover:bg-raised"
              >
                <span>Deploy on Panel</span>
                <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* RIGHT: Paid Dedicated-IPv4 KVM VPS */}
          <article
            data-reveal="fade"
            style={{ "--delay": "90ms" } as React.CSSProperties}
            className="plate-card relative flex flex-col justify-between overflow-hidden border-line-strong p-6 sm:p-8"
          >
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-45 blur-3xl"
              style={{ background: "var(--v-glow-primary)" }}
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-capsule border border-accent/35 bg-accent/12 px-3 py-1 font-mono text-xs font-semibold text-accent">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  Paid · Dedicated Public IPv4
                </span>
                <span className="font-mono text-xs text-muted">
                  {source === "live" && paidPreview.length > 0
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

              {/* Live Paid Plans Preview */}
              {paidPreview.length > 0 && (
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {paidPreview.map((plan) => (
                    <div
                      key={plan.id}
                      className="rounded-row border border-line bg-surface/80 p-3.5"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-text">
                          {plan.name}
                        </span>
                        <span className="font-mono text-xs font-semibold text-accent">
                          ${plan.price_usd}/mo
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-muted">
                        {plan.cpu} vCPU · {formatRamGb(plan.ram_mb)} · {plan.disk_gb} GB NVMe
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <ul className="mt-6 space-y-2.5 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <strong className="font-medium text-text">Zero 72-hour checks</strong>{" "}
                    and zero ad-unlock gates — unmetered 24/7 uptime
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    Full <strong className="font-medium text-text">Windows &amp; Linux</strong>{" "}
                    support with custom ISO mounts and dedicated public IPv4
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Coins className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    Provisioned via Discord sales tickets with crypto settlement:{" "}
                    <span className="font-mono text-xs text-text">
                      {PAID_VPS_CONFIG.paymentCoins.join(" · ")}
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <a
                href={VERTEX_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-capsule bg-accent px-5 text-sm font-semibold text-accent-contrast shadow-[0_10px_28px_-10px_var(--v-glow-primary)] transition-all hover:brightness-110"
              >
                <span>Order via Discord Ticket</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/plans#compare"
                className="inline-flex h-11 items-center gap-1.5 rounded-capsule border border-line bg-surface px-4 text-sm font-medium text-text transition-colors hover:border-line-strong hover:bg-raised"
              >
                <span>Compare Free vs Paid</span>
                <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
