"use client";

import { ArrowRight, Check, Minus } from "@phosphor-icons/react";
import Link from "next/link";
import { useMemo } from "react";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { FALLBACK_PAID_PLANS, VERTEX_LINKS } from "@/lib/vertex-data";

export function FreeVsPaidSection() {
  const { data } = useVertexCatalog();

  const minPaidUsd = useMemo(() => {
    const source =
      data.paid_plans.length > 0 ? data.paid_plans : FALLBACK_PAID_PLANS;
    return Math.min(...source.map((p) => p.price_usd));
  }, [data.paid_plans]);

  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="relative border-b border-white/[0.08] bg-[#06070a] py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <div className="max-w-[660px]">
          <p className="caption-4 font-mono text-sky-400">./honest-compare</p>
          <h2 id="compare-heading" className="heading-2 mt-2.5 text-white">
            Free vs. Paid. Same hardware, zero hidden catches.
          </h2>
          <p className="body-6 mt-3 max-w-[58ch] text-slate-300">
            Both tiers run on bare-metal AMD Ryzen 9 5950X Proxmox KVM nodes.
            Here is exactly what stays free via community BOLTs and why paid
            dedicated IPv4 exists.
          </p>
        </div>

        {/* 2-Card Honest Comparison */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Card 1: Free BOLTs */}
          <article className="vertex-card flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-xs font-semibold whitespace-nowrap text-amber-300">
                  <BoltMark className="h-3.5 w-3.5 text-amber-400" />
                  Free · Community BOLTs
                </span>
                <span className="font-mono text-xs whitespace-nowrap text-slate-400">
                  Up to 2 active VMs
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-4xl font-bold tracking-tight text-white tabular-nums sm:text-5xl">
                  $0
                </span>
                <span className="font-mono text-sm text-slate-400">
                  / 1,000–8,000 BOLTs monthly
                </span>
              </div>

              <p className="body-6 mt-3 text-slate-300">
                Earn BOLTs via Discord invites (200 each), server boosts
                (3,000–5,000/mo), or chat quests. Ideal for tunneled web apps,
                game panels, and Docker labs.
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-5 text-sm">
                <li className="flex items-start gap-2.5 text-slate-200">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>
                    13 GB to 96 GB DDR4 ECC · 3–16 vCPU · 100–800 GB NVMe Gen4
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-200">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>
                    1-click Pterodactyl over Cloudflare Tunnel + sish SSH,
                    tmate, sshx, noVNC
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-300">
                  <Minus
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-white">
                      72h browser check:
                    </strong>{" "}
                    1 Shrinkme.io + Turnstile verification every 72h (30m grace,
                    15-day disk recovery via 3 links)
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-300">
                  <Minus
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-white">
                      Zero IPv4 NAT &amp; Linux only:
                    </strong>{" "}
                    no direct inbound public ports or Windows ISOs
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-7 border-t border-white/[0.08] pt-5">
              <a
                href={VERTEX_LINKS.panelRegister}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#121826] px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-[#1a2234]"
              >
                <span>Start free with Discord</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Card 2: Paid Dedicated IPv4 (Featured Elevated Card) */}
          <article className="vertex-card-featured flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/40 bg-blue-500/20 px-3 py-1 font-mono text-xs font-semibold whitespace-nowrap text-blue-200">
                  Paid · Dedicated Public IPv4
                </span>
                <span className="font-mono text-xs whitespace-nowrap text-sky-300">
                  Zero 72h checks
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-4xl font-bold tracking-tight text-white tabular-nums sm:text-5xl">
                  From ${minPaidUsd}
                </span>
                <span className="font-mono text-sm text-slate-300">
                  / month in crypto
                </span>
              </div>

              <p className="body-6 mt-3 text-slate-200">
                Built for production services, direct UDP/TCP game ports,
                Windows Server, and resellers who want uninterrupted uptime
                without ad gates.
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <li className="flex items-start gap-2.5 text-white">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>
                    Dedicated public IPv4 address with full unrestricted ports
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-white">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>
                    Exempt from 72h Shrinkme.io + Turnstile activity checks
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-white">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>
                    Linux templates, Windows Server, and custom ISOs + Eon CLI
                    Pro models
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-white">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>
                    Crypto settlement (USDT, SOL, BTC, LTC, ETH) · Reseller
                    ready
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              <a
                href={VERTEX_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#06070a] transition-colors hover:bg-sky-100"
              >
                <span>Order via Discord</span>
                <ArrowRight className="h-4 w-4" weight="bold" aria-hidden="true" />
              </a>
              <Link
                href="/resellers"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#0c1018]/80 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30"
              >
                Resellers
              </Link>
            </div>
          </article>
        </div>

        {/* Compact 5-Row Specification Trade-Off Matrix */}
        <div className="vertex-card mt-6 overflow-hidden">
          <div className="hidden grid-cols-12 border-b border-white/[0.08] bg-[#101624] px-5 py-3 font-mono text-xs font-semibold text-slate-300 md:grid">
            <span className="col-span-3">Dimension</span>
            <span className="col-span-4">Free (BOLTs)</span>
            <span className="col-span-5 text-sky-300">Paid (Dedicated IPv4)</span>
          </div>
          <div className="divide-y divide-white/[0.07]">
            {[
              {
                label: "Renewal",
                free: "72h browser check + 30d BOLTs",
                paid: "30-day crypto cycle · zero checks",
              },
              {
                label: "Networking",
                free: "Zero-IPv4 NAT + Cloudflare Tunnel + sish",
                paid: "Dedicated IPv4 + all TCP/UDP ports",
              },
              {
                label: "1-Click Apps",
                free: "Pterodactyl free · Incus 3 links",
                paid: "All 1-click apps unlocked immediately",
              },
              {
                label: "OS & ISOs",
                free: "Ubuntu, Debian, Alma, Alpine, Arch",
                paid: "Linux + Windows Server + custom ISOs",
              },
              {
                label: "Locations",
                free: "Frankfurt · New York · Singapore",
                paid: "Priority placement across DE / US / SG",
              },
            ].map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1.5 px-5 py-3 text-xs md:grid-cols-12 md:items-center md:gap-4"
              >
                <span className="font-mono font-semibold text-white md:col-span-3">
                  {row.label}
                </span>
                <span className="text-slate-300 md:col-span-4">
                  <span className="mr-1.5 font-mono text-[11px] text-slate-500 md:hidden">
                    Free:
                  </span>
                  {row.free}
                </span>
                <span className="text-sky-200 md:col-span-5">
                  <span className="mr-1.5 font-mono text-[11px] text-slate-500 md:hidden">
                    Paid:
                  </span>
                  {row.paid}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
