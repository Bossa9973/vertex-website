"use client";

import React, { useMemo, useState } from "react";
import NumberFlow from "@number-flow/react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Clock,
  Cpu,
  Globe,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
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
  LiquidMetalButton,
  SpotlightSurface,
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
  const { data } = useVertexCatalog();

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
      <section className="pt-32 md:pt-36 pb-16 border-b border-neutral-900">
        <div className="vx-container text-center max-w-[780px]">
          <span className="vx-section-tag mb-5">
            <BrandIcon slug="amd" alt="AMD" className="w-4 h-4" />
            {HARDWARE_SPECS.cpuModel} · {HARDWARE_SPECS.hypervisor}
          </span>
          <h1 className="vx-heading-hero vx-h1 mb-5">
            Ryzen 9 5950X KVM Plans
          </h1>
          <p className="text-[16px] text-neutral-400 leading-relaxed max-w-[620px] mx-auto mb-8">
            Earn up to 96 GB DDR4 ECC RAM free with community BOLTs, or deploy
            unmetered Dedicated Public IPv4 servers in crypto with zero 72-hour
            activity checks.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
            <LiquidMetalButton preset="chromatic" strength={0.85}>
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-3 text-[14.5px] font-semibold text-white no-underline transition-colors"
              >
                Create free server
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </LiquidMetalButton>
            <button
              type="button"
              onClick={() => openSalesModal("paid")}
              className="vx-btn-secondary"
            >
              Order Dedicated IPv4
              <ArrowRight className="w-4 h-4 text-neutral-400" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[12.5px]">
            {[
              { label: "All 14 Tiers", href: "#tiers" },
              { label: "BOLTs Calculator", href: "#calculator" },
              { label: "OS Templates", href: "#templates" },
              { label: "Free vs. Paid", href: "#compare" },
            ].map((pill) => (
              <a
                key={pill.label}
                href={pill.href}
                className="px-3.5 py-1.5 rounded-full border border-neutral-800 bg-neutral-950 text-neutral-300 hover:text-white hover:border-neutral-700 no-underline transition-colors"
              >
                {pill.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers Catalog */}
      <section id="tiers" className="py-20 scroll-mt-24">
        <div className="vx-container space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="vx-section-tag mb-3">
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                Catalog Matrix
              </span>
              <h2 className="vx-heading-gradient vx-h2">
                {track === "free"
                  ? "10 Free BOLTs KVM Tiers"
                  : "4 Paid Dedicated IPv4 Tiers"}
              </h2>
            </div>

            <FluidPillTabs
              layoutId="plans-page-track"
              value={track}
              onChange={setTrack}
              tabs={[
                {
                  id: "free",
                  label: "Free · BOLTs",
                  icon: <Zap className="w-3.5 h-3.5 text-amber-400" />,
                  badge: "10",
                },
                {
                  id: "paid",
                  label: "Paid · Dedicated IPv4",
                  icon: <Globe className="w-3.5 h-3.5 text-blue-400" />,
                  badge: "4",
                },
              ]}
            />
          </div>

          {track === "free" ? (
            <div className="vx-table-wrap">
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
                      <td className="font-semibold text-white">{plan.name}</td>
                      <td className="vx-mono text-white">
                        {formatRamGb(plan.ram_mb)}
                      </td>
                      <td className="vx-mono">{plan.cpu} vCPU</td>
                      <td className="vx-mono">{plan.disk_gb} GB</td>
                      <td className="vx-mono text-amber-300 font-medium">
                        {formatBolts(plan.bolts)}
                      </td>
                      <td className="text-[13px] text-neutral-400">
                        Zero-IPv4 NAT + Tunnel
                      </td>
                      <td className="text-right">
                        <a
                          href={VERTEX_LINKS.panel}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-900 hover:bg-blue-600 border border-neutral-800 hover:border-blue-500 text-[12.5px] font-medium text-white no-underline transition-colors"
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {paidPlans.map((plan, idx) => (
                <SpotlightSurface
                  key={plan.id}
                  beam={idx === 1}
                  beamColor="blue"
                  className="p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[16px] font-semibold text-white">
                        {plan.name}
                      </span>
                      <span className="vx-mono text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
                        Dedicated IPv4
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1 mb-5">
                      <span className="vx-mono text-[34px] font-semibold text-white">
                        ${plan.price_usd}
                      </span>
                      <span className="text-[13px] text-neutral-500">/mo</span>
                    </div>
                    <ul className="space-y-2.5 list-none p-0 m-0 text-[13.5px] text-neutral-300 mb-6">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span className="vx-mono">
                          {formatRamGb(plan.ram_mb)} DDR4 ECC
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span className="vx-mono">
                          {plan.cpu} Ryzen 9 vCPU
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span className="vx-mono">
                          {plan.disk_gb} GB NVMe Gen4
                        </span>
                      </li>
                      <li className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Zero 72h checks · Custom ISOs</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openSalesModal("paid")}
                    className={
                      idx === 1
                        ? "vx-btn-primary w-full justify-center text-[13.5px] py-2.5"
                        : "vx-btn-secondary w-full justify-center text-[13.5px] py-2.5"
                    }
                  >
                    Order in crypto
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </SpotlightSurface>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Interactive BOLTs Calculator */}
      <section id="calculator" className="py-20 vx-divider scroll-mt-24">
        <div className="vx-container">
          <SpotlightSurface beam beamColor="gold" className="p-6 md:p-9">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <div>
                <span className="vx-section-tag mb-4">
                  <Calculator className="w-3.5 h-3.5 text-amber-400" />
                  Interactive BOLTs Planner
                </span>
                <h2 className="vx-heading-gradient vx-h2 mb-3">
                  Calculate your path to free compute.
                </h2>
                <p className="text-[14.5px] text-neutral-400 leading-relaxed mb-6">
                  Combine Discord server boosts (3,000–5,000 BOLTs/mo), active
                  chat milestones, and verified invites (200 BOLTs each) to
                  reach any tier.
                </p>

                <div className="space-y-3">
                  {BOLTS_EARN_METHODS.map((m) => (
                    <div
                      key={m.title}
                      className="rounded-xl border border-neutral-800 bg-black/70 px-4 py-3 flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="text-[13.5px] font-medium text-white">
                          {m.title}
                        </div>
                        <div className="text-[12px] text-neutral-400">
                          {m.requirement}
                        </div>
                      </div>
                      <span className="vx-mono text-[12.5px] text-amber-300 shrink-0">
                        {m.reward}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-800 bg-black p-6 space-y-6">
                <div>
                  <label className="block text-[13px] font-medium text-neutral-300 mb-2.5">
                    1. Select target Free KVM tier
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {freePlans.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setTargetPlanId(p.id)}
                        className={`px-3 py-1.5 rounded-lg vx-mono text-[12px] border transition-colors cursor-pointer ${
                          targetPlan.id === p.id
                            ? "bg-amber-500/20 border-amber-400 text-amber-200"
                            : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white"
                        }`}
                      >
                        {formatRamGb(p.ram_mb)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-neutral-300 mb-2.5">
                    2. Discord Server Boosts
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { count: 0, label: "0 Boosts" },
                      { count: 1, label: "1 Boost (+3k)" },
                      { count: 2, label: "2+ Boosts (+5k)" },
                    ].map((opt) => (
                      <button
                        key={opt.count}
                        type="button"
                        onClick={() => setBoostCount(opt.count)}
                        className={`py-2 px-3 rounded-xl text-[12.5px] font-medium border transition-colors cursor-pointer ${
                          boostCount === opt.count
                            ? "bg-blue-600/20 border-blue-500 text-white"
                            : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[13px] mb-2">
                    <span className="text-neutral-300">
                      3. Monthly chat &amp; event BOLTs
                    </span>
                    <span className="vx-mono text-amber-300">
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

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-neutral-800">
                  <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
                    <div className="text-[12px] text-neutral-400 mb-1">
                      Required for {formatRamGb(targetPlan.ram_mb)}
                    </div>
                    <div className="vx-mono text-[24px] font-semibold text-amber-300">
                      <NumberFlow value={targetPlan.bolts} />
                      <span className="text-[12px] text-neutral-500 ml-1">
                        BOLTs
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-4">
                    <div className="text-[12px] text-neutral-400 mb-1">
                      Additional invites needed
                    </div>
                    <div className="vx-mono text-[24px] font-semibold text-emerald-400">
                      <NumberFlow value={invitesNeeded} />
                      <span className="text-[12px] text-neutral-500 ml-1">
                        invites
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightSurface>
        </div>
      </section>

      {/* OS Templates with Real Official Distro SVGs */}
      <section id="templates" className="py-20 vx-divider scroll-mt-24">
        <div className="vx-container space-y-8">
          <div>
            <span className="vx-section-tag mb-3">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              KVM Templates
            </span>
            <h2 className="vx-heading-gradient vx-h2">
              Instant Linux &amp; Windows Server images
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {templates.map((tpl) => (
              <SpotlightSurface key={tpl.uuid} className="p-4 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-black border border-neutral-800 flex items-center justify-center shrink-0">
                  <BrandIcon
                    slug={distroSlug(tpl.name)}
                    alt={tpl.name}
                    className="w-5 h-5"
                  />
                </span>
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold text-white truncate">
                    {tpl.name}
                  </div>
                  <div className="text-[12px] text-neutral-400 truncate">
                    Proxmox KVM image
                  </div>
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* Free vs Paid Comparison */}
      <section id="compare" className="py-20 vx-divider scroll-mt-24">
        <div className="vx-container-md">
          <div className="text-center mb-10">
            <h2 className="vx-heading-gradient vx-h2 mb-3">
              Free vs. Paid at a glance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SpotlightSurface className="p-6 space-y-3.5">
              <div className="flex items-center gap-2 text-[16px] font-semibold text-white pb-3 border-b border-neutral-800">
                <Zap className="w-4 h-4 text-amber-400" />
                Free · BOLTs
              </div>
              <div className="flex items-start gap-2.5 text-[14px] text-neutral-300">
                <Clock className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                <span>72h Shrinkme + Turnstile activity check (30m grace)</span>
              </div>
              <div className="flex items-start gap-2.5 text-[14px] text-neutral-300">
                <Terminal className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Zero-IPv4 NAT + Cloudflare Tunnel + sish / noVNC</span>
              </div>
              <div className="flex items-start gap-2.5 text-[14px] text-neutral-300">
                <BrandIcon slug="linux" alt="Linux" className="w-4 h-4 mt-0.5" />
                <span>Strictly Linux templates · Up to 2 VMs per account</span>
              </div>
            </SpotlightSurface>

            <SpotlightSurface beam beamColor="blue" className="p-6 space-y-3.5">
              <div className="flex items-center gap-2 text-[16px] font-semibold text-white pb-3 border-b border-neutral-800">
                <Globe className="w-4 h-4 text-blue-400" />
                Paid · Dedicated IPv4
              </div>
              <div className="flex items-start gap-2.5 text-[14px] text-neutral-200">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Zero 72h checks · Zero ad gates · Unrestricted ports</span>
              </div>
              <div className="flex items-start gap-2.5 text-[14px] text-neutral-200">
                <BrandIcon slug="windows" alt="Windows" className="w-4 h-4 mt-0.5" />
                <span>Linux, Windows Server, custom ISOs + Eon Pro models</span>
              </div>
              <div className="flex items-center gap-2.5 text-[14px] text-neutral-200">
                <div className="flex items-center gap-1 shrink-0">
                  <BrandIcon slug="tether" alt="USDT" className="w-4 h-4" />
                  <BrandIcon slug="solana" alt="SOL" className="w-4 h-4" />
                  <BrandIcon slug="bitcoin" alt="BTC" className="w-4 h-4" />
                </div>
                <span>Crypto settlement from $14/mo via Discord sales</span>
              </div>
            </SpotlightSurface>
          </div>

          <div className="mt-8 text-center">
            <Link href="/vertex/faq" className="vx-btn-secondary">
              Have billing or renewal questions? Read FAQ
              <ArrowRight className="w-4 h-4 text-neutral-400" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
