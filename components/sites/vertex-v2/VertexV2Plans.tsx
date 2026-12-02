"use client";

import React, { useMemo, useState } from "react";
import NumberFlow from "@number-flow/react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { formatBolts, formatRamGb } from "@/lib/utils";
import {
  BOLTS_EARN_METHODS,
  FALLBACK_PAID_PLANS,
  FALLBACK_TEMPLATES,
  FREE_BOLTS_PLANS,
  HARDWARE_SPECS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
import {
  BrandIcon,
  FluidPillTabs,
  FreeLimitsStrip,
  LiveSourceLabel,
  usePrefersReducedMotion,
  type BrandSlug,
} from "./VertexWebGLPrimitives";
import { useVertexV2Modal } from "./VertexV2Shell";

function distroSlug(name: string): BrandSlug {
  const n = name.toLowerCase();
  if (n.includes("ubuntu")) return "ubuntu";
  if (n.includes("debian")) return "debian";
  if (n.includes("alma")) return "almalinux";
  if (n.includes("alpine")) return "alpine";
  if (n.includes("arch")) return "archlinux";
  if (n.includes("windows")) return "windows";
  return "linux";
}

export function VertexV2Plans() {
  const { openSalesModal } = useVertexV2Modal();
  const { data, source } = useVertexCatalog();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [track, setTrack] = useState<"free" | "paid">("free");
  const [targetPlanId, setTargetPlanId] = useState<number>(5);
  const [boostCount, setBoostCount] = useState<number>(1);
  const [chatBonus, setChatBonus] = useState<number>(400);

  const freePlans = useMemo(
    () =>
      data.platform_plans.length > 0 ? data.platform_plans : FREE_BOLTS_PLANS,
    [data.platform_plans],
  );
  const paidPlans = useMemo(
    () => (data.paid_plans.length > 0 ? data.paid_plans : FALLBACK_PAID_PLANS),
    [data.paid_plans],
  );
  const templates = useMemo(
    () => (data.templates.length > 0 ? data.templates : FALLBACK_TEMPLATES),
    [data.templates],
  );

  const targetPlan =
    freePlans.find((p) => p.id === targetPlanId) ?? freePlans[4] ?? freePlans[0];

  const boostBolts = boostCount >= 2 ? 5000 : boostCount === 1 ? 3000 : 0;
  const remainingBolts = Math.max(
    0,
    targetPlan.bolts - boostBolts - chatBonus,
  );
  const invitesNeeded = Math.ceil(remainingBolts / 200);

  return (
    <>
      {/* Hero */}
      <section className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)]">
        <div className="max-w-[760px]">
          <span className="eyebrow-tag">
            {HARDWARE_SPECS.cpuModel} · {HARDWARE_SPECS.hypervisor}
          </span>
          <h1 className="vx-heading-hero vx-h1 mb-4">
            Ryzen 9 5950X KVM Plans
          </h1>
          <p className="text-[15.5px] text-[#A1A1AA] leading-relaxed mb-7">
            Earn up to 96 GB DDR4 ECC RAM free with community BOLTs, or deploy
            unmetered Dedicated Public IPv4 servers in crypto with zero 72-hour
            activity checks.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-7">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Create free server
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => openSalesModal("paid")}
              className="btn-secondary"
            >
              Order Dedicated IPv4
              <ArrowRight className="w-4 h-4 text-[#A1A1AA]" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: "All 14 Tiers", href: "#tiers" },
              { label: "BOLTs Calculator", href: "#calculator" },
              { label: "OS Templates", href: "#templates" },
              { label: "Free vs. Paid", href: "#compare" },
            ].map((anchor) => (
              <a
                key={anchor.label}
                href={anchor.href}
                className="px-3 py-1.5 rounded-[4px] border border-[rgba(255,255,255,0.12)] bg-[#0B0B0D] vx-mono text-[11.5px] text-[#A1A1AA] hover:text-[#F4F4F5] no-underline transition-colors"
              >
                {anchor.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers Catalog */}
      <section id="tiers" className="border-b border-[rgba(255,255,255,0.08)] scroll-mt-24">
        <div className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-4 mb-2">
              <span className="vx-eyebrow !mb-0">CATALOG MATRIX</span>
              <LiveSourceLabel source={source} />
            </div>
            <h2 className="vx-heading-gradient vx-h2">
              {track === "free"
                ? `${freePlans.length} Free BOLTs KVM Tiers`
                : `${paidPlans.length} Paid Dedicated IPv4 Tiers`}
            </h2>
          </div>

          <FluidPillTabs
            value={track}
            onChange={setTrack}
            tabs={[
              { id: "free", label: "Free · BOLTs", badge: String(freePlans.length) },
              { id: "paid", label: "Paid · Dedicated IPv4", badge: String(paidPlans.length) },
            ]}
          />
        </div>

        {track === "free" ? (
          <div className="overflow-x-auto bg-[#060607]">
            <table className="vx-table">
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>DDR4 ECC RAM</th>
                  <th>Ryzen 9 vCPU</th>
                  <th>NVMe Gen4</th>
                  <th>BOLTs / 30d</th>
                  <th>Network</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {freePlans.map((plan) => (
                  <tr key={plan.id}>
                    <td className="font-medium text-[#F4F4F5]">{plan.name}</td>
                    <td className="vx-mono text-[#F4F4F5]">
                      {formatRamGb(plan.ram_mb)}
                    </td>
                    <td className="vx-mono text-[#E4E4E7]">{plan.cpu} vCPU</td>
                    <td className="vx-mono text-[#E4E4E7]">{plan.disk_gb} GB</td>
                    <td className="vx-mono text-[#F59E0B]">
                      <span className="inline-flex items-center gap-1.5">
                        <BoltMark className="w-3.5 h-3.5 text-[#F59E0B]" />
                        {formatBolts(plan.bolts)}
                      </span>
                    </td>
                    <td className="text-[13px] text-[#A1A1AA]">
                      Zero-IPv4 NAT + Tunnel
                    </td>
                    <td className="text-right">
                      <a
                        href={VERTEX_LINKS.panel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#0B0B0D] hover:bg-[#F4F4F5] border border-[rgba(255,255,255,0.16)] text-[12px] font-medium text-[#F4F4F5] hover:text-[#060607] no-underline transition-colors"
                      >
                        Deploy
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[rgba(255,255,255,0.08)]">
            {paidPlans.map((plan, idx) => (
              <div
                key={plan.id}
                className="bg-[#060607] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[15.5px] font-semibold text-[#F4F4F5]">
                      {plan.name}
                    </span>
                    <span className="vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#71717A]">
                      DEDICATED IPV4
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="vx-mono text-[32px] font-semibold text-[#F4F4F5]">
                      ${plan.price_usd}
                    </span>
                    <span className="vx-mono text-[12px] text-[#71717A]">/mo</span>
                  </div>
                  <ul className="space-y-2 list-none p-0 m-0 vx-mono text-[12.5px] text-[#E4E4E7] mb-6 border-t border-[rgba(255,255,255,0.08)] pt-4">
                    <li>{formatRamGb(plan.ram_mb)} DDR4 ECC</li>
                    <li>{plan.cpu} Ryzen 9 vCPU</li>
                    <li>{plan.disk_gb} GB NVMe Gen4</li>
                    <li className="text-[#A1A1AA]">Zero 72h checks · Custom ISOs</li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openSalesModal("paid")}
                  className={
                    idx === 1
                      ? "btn-primary w-full justify-center text-[13px]"
                      : "btn-secondary w-full justify-center text-[13px]"
                  }
                >
                  Order in crypto
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
        <FreeLimitsStrip mode={track} className="border-x-0 border-b-0" />
      </section>

      {/* Interactive BOLTs Calculator */}
      <section id="calculator" className="border-b border-[rgba(255,255,255,0.08)] scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)]">
          <div className="bg-[#060607] p-6 md:p-10">
            <span className="eyebrow-tag">INTERACTIVE BOLTS PLANNER</span>
            <h2 className="vx-heading-gradient vx-h2 mb-3">
              Calculate your path to free compute.
            </h2>
            <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed mb-6">
              Combine Discord server boosts (3,000–5,000 BOLTs/mo), active
              chat milestones, and verified invites (200 BOLTs each) to reach
              any tier.
            </p>

            <div className="divide-y divide-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)]">
              {BOLTS_EARN_METHODS.map((m) => (
                <div
                  key={m.title}
                  className="bg-[#0B0B0D] px-4 py-3 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-[13.5px] font-medium text-[#F4F4F5]">
                      {m.title}
                    </div>
                    <div className="text-[12px] text-[#A1A1AA]">
                      {m.requirement}
                    </div>
                  </div>
                  <span className="vx-mono text-[12px] text-[#E4E4E7] shrink-0">
                    {m.reward}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0B0B0D] p-6 md:p-10 space-y-6">
            <div>
              <label className="block vx-mono text-[11px] uppercase tracking-[0.1em] text-[#71717A] mb-2.5">
                01 / SELECT TARGET FREE KVM TIER
              </label>
              <div className="flex flex-wrap gap-1.5">
                {freePlans.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setTargetPlanId(p.id)}
                    className={`px-3 py-1.5 rounded-[4px] vx-mono text-[12px] border transition-colors cursor-pointer ${
                      targetPlan.id === p.id
                        ? "bg-[#F4F4F5] border-[#F4F4F5] text-[#060607] font-medium"
                        : "bg-[#060607] border-[rgba(255,255,255,0.12)] text-[#A1A1AA] hover:text-[#F4F4F5]"
                    }`}
                  >
                    {formatRamGb(p.ram_mb)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block vx-mono text-[11px] uppercase tracking-[0.1em] text-[#71717A] mb-2.5">
                02 / DISCORD SERVER BOOSTS
              </label>
              <div className="grid grid-cols-3 gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.12)] rounded-[4px] overflow-hidden">
                {[
                  { count: 0, label: "0 Boosts" },
                  { count: 1, label: "1 Boost (+3k)" },
                  { count: 2, label: "2+ Boosts (+5k)" },
                ].map((opt) => (
                  <button
                    key={opt.count}
                    type="button"
                    onClick={() => setBoostCount(opt.count)}
                    className={`py-2 px-3 text-[12.5px] font-medium border-0 transition-colors cursor-pointer ${
                      boostCount === opt.count
                        ? "bg-[#F4F4F5] text-[#060607]"
                        : "bg-[#060607] text-[#A1A1AA] hover:text-[#F4F4F5]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <span className="vx-mono text-[11px] uppercase tracking-[0.1em] text-[#71717A]">
                  03 / MONTHLY CHAT &amp; EVENT BOLTS
                </span>
                <span className="vx-mono text-[#F4F4F5]">
                  {formatBolts(chatBonus)} BOLTs
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={2000}
                step={100}
                value={chatBonus}
                onChange={(e) => setChatBonus(Number(e.target.value))}
                className="vx-range"
              />
            </div>

            <div className="vx-hairline-grid grid-cols-2 border border-[rgba(255,255,255,0.08)]">
              <div className="vx-cell vx-cell--canvas p-4">
                <div className="vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#71717A] mb-1">
                  REQUIRED FOR {formatRamGb(targetPlan.ram_mb)}
                </div>
                <div className="vx-mono text-[24px] font-semibold text-[#F59E0B] inline-flex items-center gap-1.5">
                  <BoltMark className="w-4 h-4 text-[#F59E0B]" />
                  <NumberFlow
                    animated={!prefersReducedMotion}
                    value={targetPlan.bolts}
                  />
                  <span className="text-[12px] text-[#A1A1AA] ml-0.5">BOLTs</span>
                </div>
              </div>
              <div className="vx-cell vx-cell--canvas p-4">
                <div className="vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#71717A] mb-1">
                  INVITES NEEDED
                </div>
                <div className="vx-mono text-[24px] font-semibold text-[#E4E4E7]">
                  <NumberFlow
                    animated={!prefersReducedMotion}
                    value={invitesNeeded}
                  />
                  <span className="text-[12px] text-[#A1A1AA] ml-1">invites</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OS Templates */}
      <section id="templates" className="border-b border-[rgba(255,255,255,0.08)] scroll-mt-24">
        <div className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)]">
          <span className="eyebrow-tag">KVM TEMPLATES</span>
          <h2 className="vx-heading-gradient vx-h2">
            Instant Linux &amp; Windows Server images
          </h2>
        </div>

        <div className="vx-hairline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {templates.map((tpl) => (
            <div key={tpl.uuid} className="vx-cell vx-cell--canvas p-4 flex items-center gap-3">
              <BrandIcon
                slug={distroSlug(tpl.name)}
                alt={tpl.name}
                monochrome
                className="w-4 h-4 opacity-85"
              />
              <div className="min-w-0">
                <div className="text-[13.5px] font-medium text-[#F4F4F5] truncate">
                  {tpl.name}
                </div>
                <div className="vx-mono text-[11px] text-[#71717A] truncate">
                  Proxmox KVM image
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Free vs Paid Comparison */}
      <section id="compare" className="scroll-mt-24">
        <div className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="vx-heading-gradient vx-h2">Free vs. Paid at a glance</h2>
          <Link href="/vertex/faq" className="btn-secondary vx-btn-primary-sm">
            Read billing FAQ
            <ArrowRight className="w-3.5 h-3.5 text-[#A1A1AA]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)]">
          <div className="bg-[#060607] p-6 md:p-8 space-y-3">
            <div className="vx-mono text-[12px] uppercase tracking-[0.1em] text-[#F4F4F5] pb-3 border-b border-[rgba(255,255,255,0.08)]">
              FREE · BOLTS
            </div>
            <p className="text-[14px] text-[#A1A1AA]">
              72h Shrinkme + Turnstile activity check (30m grace window)
            </p>
            <p className="text-[14px] text-[#A1A1AA]">
              Zero-IPv4 NAT + Cloudflare Tunnel + sish / tmate / noVNC
            </p>
            <p className="text-[14px] text-[#A1A1AA]">
              Strictly Linux templates · Up to 2 active free VMs per account
            </p>
          </div>

          <div className="bg-[#0B0B0D] p-6 md:p-8 space-y-3">
            <div className="vx-mono text-[12px] uppercase tracking-[0.1em] text-[#F4F4F5] pb-3 border-b border-[rgba(255,255,255,0.08)]">
              PAID · DEDICATED IPV4
            </div>
            <p className="text-[14px] text-[#E4E4E7]">
              Zero 72h checks · Zero ad gates · Unrestricted TCP/UDP ports
            </p>
            <p className="text-[14px] text-[#E4E4E7]">
              Linux, Windows Server, custom ISOs + Eon Pro models
            </p>
            <p className="text-[14px] text-[#E4E4E7]">
              Crypto settlement from $14/mo via Discord sales
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
