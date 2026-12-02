"use client";

import React, { useMemo, useState } from "react";
import NumberFlow from "@number-flow/react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { formatBolts, formatRamGb } from "@/lib/utils";
import {
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
import { CommissionWebGLBanner } from "./CommissionWebGLBanner";
import {
  BrandIcon,
  CopyConfirmPill,
  FluidPillTabs,
  FreeLimitsStrip,
  IsoLocationBadge,
  LiveSourceLabel,
  ScreenshotLightbox,
  SegmentedMeter,
  usePrefersReducedMotion,
  type BrandSlug,
  type LightboxItem,
} from "./VertexWebGLPrimitives";
import {
  VERTEX_V2_CONFIG,
  resolveNodeIsoCode,
  resolveNodeRegionLabel,
} from "./vertex-v2-config";
import { useVertexV2Modal } from "./VertexV2Shell";

const FEATURED_FREE_IDS = new Set([1, 2, 5, 8, 10]);

const STACK_BRANDS: { slug: BrandSlug; label: string }[] = [
  { slug: "amd", label: "RYZEN 9 5950X" },
  { slug: "proxmox", label: "PROXMOX KVM" },
  { slug: "cloudflare", label: "CLOUDFLARE TUNNEL" },
  { slug: "pterodactyl", label: "PTERODACTYL" },
  { slug: "docker", label: "DOCKER" },
];

const OS_TEMPLATES: { slug: BrandSlug; label: string; paidOnly?: boolean }[] = [
  { slug: "ubuntu", label: "Ubuntu" },
  { slug: "debian", label: "Debian" },
  { slug: "almalinux", label: "AlmaLinux" },
  { slug: "alpine", label: "Alpine" },
  { slug: "archlinux", label: "Arch" },
  { slug: "windows", label: "Windows Server", paidOnly: true },
];

const PTERO_STACK: { name: string; slug: BrandSlug }[] = [
  { name: "Nginx", slug: "nginx" },
  { name: "MariaDB", slug: "mariadb" },
  { name: "Redis", slug: "redis" },
  { name: "PHP 8.3", slug: "php" },
  { name: "Docker", slug: "docker" },
  { name: "Pterodactyl", slug: "pterodactyl" },
];

const VMGUARD_POLICIES = [
  {
    mode: "TERMINATE_CONFIRMED",
    behavior: "Isolates confirmed Stratum/XMRig containers (default)",
  },
  {
    mode: "ALERT_ONLY",
    behavior: "Discord webhook alert; workloads keep running",
  },
] as const;

const EON_PROVIDERS = [
  { provider: "OpenAI", tier: "FREE" },
  { provider: "Anthropic", tier: "PRO" },
  { provider: "Google", tier: "FREE" },
  { provider: "DeepSeek", tier: "FREE" },
  { provider: "Alibaba", tier: "PRO" },
] as const;

function formatCityList(cities: string[]): string {
  if (cities.length === 0) return "Frankfurt, New York and Singapore";
  if (cities.length === 1) return cities[0];
  if (cities.length === 2) return `${cities[0]} and ${cities[1]}`;
  return `${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}`;
}

export function VertexV2Landing() {
  const { openSalesModal } = useVertexV2Modal();
  const { data, source } = useVertexCatalog();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [tierMode, setTierMode] = useState<"free" | "paid">("free");
  const [selectedFreeId, setSelectedFreeId] = useState<number>(5);
  const [selectedPaidId, setSelectedPaidId] = useState<number>(102);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  const nodes =
    data.nodes.length > 0 ? data.nodes : VERTEX_V2_CONFIG.fallbackNodes;
  const operationalNodes = nodes.filter(
    (n) => n.status === "operational",
  ).length;

  const freePlans = useMemo(
    () =>
      data.platform_plans.length > 0 ? data.platform_plans : FREE_BOLTS_PLANS,
    [data.platform_plans],
  );
  const paidPlans = useMemo(
    () => (data.paid_plans.length > 0 ? data.paid_plans : FALLBACK_PAID_PLANS),
    [data.paid_plans],
  );
  const featuredFree = useMemo(() => {
    const picked = freePlans.filter((p) => FEATURED_FREE_IDS.has(p.id));
    return picked.length >= 4 ? picked.slice(0, 5) : freePlans.slice(0, 5);
  }, [freePlans]);

  const activeFree =
    freePlans.find((p) => p.id === selectedFreeId) ??
    featuredFree[2] ??
    freePlans[0];
  const activePaid =
    paidPlans.find((p) => p.id === selectedPaidId) ?? paidPlans[0];

  const heroNodes = nodes.slice(0, 3);
  const cityNames = heroNodes.map((n) =>
    resolveNodeRegionLabel(n).split(",")[0].trim(),
  );
  const regionCodesMeta = heroNodes
    .map((n) => (n.location_code ?? resolveNodeIsoCode(n).split("-")[0]).toUpperCase())
    .join(" · ");
  const lowestPaidUsd = paidPlans[0]?.price_usd ?? 14;
  const totalPlansCount = freePlans.length + paidPlans.length;

  const onboardingSteps = [
    {
      num: "01",
      title: "Get BOLTs or pay in crypto",
      desc: "Claim BOLTs through Discord invites (200 each), server boosts or chat milestones. Or pay for a Dedicated IPv4 plan in crypto.",
      meta: `${formatBolts(freePlans[0]?.bolts ?? 1000)} BOLTs OR $${lowestPaidUsd}/mo`,
    },
    {
      num: "02",
      title: "Pick region and OS",
      desc: "Choose a node and a Linux template. Paid plans can also use Windows Server or a custom ISO.",
      meta: regionCodesMeta,
    },
    {
      num: "03",
      title: "Deploy",
      desc: "Proxmox clones the image and the QEMU Guest Agent finishes setup. 1-click apps install themselves.",
      meta: "~5 MIN FOR PTERODACTYL",
    },
    {
      num: "04",
      title: "Connect",
      desc: "SSH through the relay, open sshx or noVNC in the browser, or use your Cloudflare Tunnel.",
      meta: `ssh ${VERTEX_LINKS.sshHost}`,
    },
  ] as const;

  return (
    <>
      {/* ── SECTION 6.1: Split Hero Locked to 1200px Structural Spine ─────── */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <div className="vx-hairline-grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left Hero Copy Cell */}
          <div className="vx-cell vx-cell--canvas p-6 md:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <Link
                href="/vertex/status"
                className="inline-flex items-center gap-2.5 vx-mono text-[11px] uppercase tracking-[0.12em] text-[#E4E4E7] hover:text-white no-underline mb-6 transition-colors"
              >
                {source === "live" ? (
                  <>
                    <span className="vx-status-dot" aria-hidden="true" />
                    <span>
                      {operationalNodes}/{nodes.length} NODES ONLINE
                    </span>
                  </>
                ) : (
                  <span className="text-[#A1A1AA]">FALLBACK SNAPSHOT</span>
                )}
                <ArrowRight className="w-3 h-3 text-[#71717A]" />
              </Link>

              <h1 className="vx-heading-hero vx-h1-hero mb-5 max-w-[580px]">
                Bare-metal Ryzen 9 KVM servers. Free with BOLTs, or paid in
                crypto.
              </h1>

              <p className="text-[15.5px] md:text-[16.5px] leading-[1.65] text-[#A1A1AA] max-w-[540px] mb-8">
                13 GB to 96 GB DDR4 ECC on Proxmox KVM in{" "}
                {formatCityList(cityNames)}. Earn BOLTs through Discord, or pay
                from ${lowestPaidUsd}/mo for a dedicated IPv4.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mb-10">
                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto"
                >
                  Create free server
                </a>

                <Link
                  href="/vertex/plans"
                  className="btn-secondary w-full sm:w-auto"
                >
                  Compare plans
                </Link>
              </div>
            </div>

            <div className="pt-5 border-t border-[rgba(255,255,255,0.08)]">
              <div className="vx-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A] mb-3">
                HARDWARE &amp; AUTOMATION STACK
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 vx-mono text-[11.5px] text-[#E4E4E7]">
                {STACK_BRANDS.map((brand) => (
                  <span
                    key={brand.slug}
                    className="inline-flex items-center gap-2"
                  >
                    <BrandIcon
                      slug={brand.slug}
                      alt={brand.label}
                      monochrome
                      className="w-3.5 h-3.5 opacity-85"
                    />
                    <span>{brand.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Hero Cell: Flush 1px-Bordered Live Panel Frame */}
          <div className="vx-cell flex flex-col justify-between">
            {/* Minimal 28px Monospace Header Bar */}
            <div className="h-7 px-3 border-b border-[rgba(255,255,255,0.08)] bg-[#060607] flex items-center justify-between gap-2">
              <span className="vx-mono text-[11px] text-[#A1A1AA] truncate">
                dash.vertexnodes.top/deploy
              </span>
              <span className="vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#E4E4E7] shrink-0">
                LIVE PANEL
              </span>
            </div>

            {/* Large Legible Real Panel Screenshot with Click-to-Zoom Lightbox */}
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  src: "/images/guides/pterodactyl/deploy-status-ready.jpg",
                  alt: "Vertex Panel deployment completion screen showing Pterodactyl Panel and Wings ready over Cloudflare Tunnel",
                  title: "dash.vertexnodes.top/deploy — Pterodactyl 1-Click Ready",
                })
              }
              className="group relative block w-full flex-1 bg-[#060607] overflow-hidden cursor-zoom-in border-0 p-0 text-left"
              aria-label="Expand Vertex Panel deployment screenshot"
            >
              <img
                src="/images/guides/pterodactyl/deploy-status-ready.jpg"
                alt="Vertex Panel deployment completion screen showing Pterodactyl Panel and Wings ready over Cloudflare Tunnel"
                width={1280}
                height={720}
                className="w-full h-full min-h-[260px] lg:min-h-[380px] object-cover object-top bg-[#060607] transition-opacity duration-150 group-hover:opacity-95"
              />
              <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#060607]/90 border border-[rgba(255,255,255,0.16)] vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#F4F4F5] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                <Maximize2 className="w-3 h-3" />
                Expand
              </span>
            </button>

            {/* Flush 3-Cell ISO Location Bar (Green Dot Only When In Stock, Zero Flags) */}
            <div className="vx-hairline-grid grid-cols-3 border-t border-[rgba(255,255,255,0.08)]">
              {heroNodes.map((node) => {
                const iso = resolveNodeIsoCode(node);
                return (
                  <div
                    key={node.id}
                    className="vx-cell px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <IsoLocationBadge code={iso} />
                    {node.in_stock && (
                      <span
                        className="vx-status-dot"
                        title="In stock"
                        aria-label="In stock"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6.2: Compute Configurator + Live Cluster Telemetry ────── */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        {/* Header Row */}
        <div className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <span className="vx-eyebrow">BARE-METAL COMPUTE</span>
            <h2 className="vx-heading-gradient vx-h2">
              Every plan runs on the same Ryzen 9 5950X nodes.
            </h2>
          </div>

          <FluidPillTabs
            value={tierMode}
            onChange={setTierMode}
            tabs={[
              {
                id: "free",
                label: "Free · BOLTs",
                badge: String(freePlans.length),
              },
              {
                id: "paid",
                label: "Paid · Dedicated IPv4",
                badge: String(paidPlans.length),
              },
            ]}
          />
        </div>

        {/* Flush 1px-Divided Configurator & Node Telemetry */}
        <div className="vx-hairline-grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left Grid Cell: Configurator */}
          <div className="vx-cell vx-cell--canvas p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="vx-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A] mb-3">
                {tierMode === "free"
                  ? "SELECT BOLTS ALLOCATION"
                  : "SELECT DEDICATED IPV4 TIER"}
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {tierMode === "free"
                  ? featuredFree.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedFreeId(plan.id)}
                        className={`min-h-[44px] sm:min-h-0 px-3.5 py-2 rounded-[4px] vx-mono text-[12.5px] font-medium border transition-colors cursor-pointer ${
                          activeFree.id === plan.id
                            ? "bg-[#F4F4F5] border-[#F4F4F5] text-[#060607]"
                            : "bg-[#0B0B0D] border-[rgba(255,255,255,0.12)] text-[#A1A1AA] hover:text-[#F4F4F5] hover:border-[rgba(255,255,255,0.24)]"
                        }`}
                      >
                        {formatRamGb(plan.ram_mb)}
                      </button>
                    ))
                  : paidPlans.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPaidId(plan.id)}
                        className={`min-h-[44px] sm:min-h-0 px-3.5 py-2 rounded-[4px] vx-mono text-[12.5px] font-medium border transition-colors cursor-pointer ${
                          activePaid.id === plan.id
                            ? "bg-[#F4F4F5] border-[#F4F4F5] text-[#060607]"
                            : "bg-[#0B0B0D] border-[rgba(255,255,255,0.12)] text-[#A1A1AA] hover:text-[#F4F4F5] hover:border-[rgba(255,255,255,0.24)]"
                        }`}
                      >
                        {plan.name} · {formatRamGb(plan.ram_mb)}
                      </button>
                    ))}
              </div>

              {/* Single Flush 1px-Divided 4-Cell Spec Strip */}
              <div className="vx-hairline-grid grid-cols-2 sm:grid-cols-4 border border-[rgba(255,255,255,0.08)]">
                <div className="vx-cell p-4">
                  <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1.5">
                    DDR4 ECC RAM
                  </div>
                  <div className="vx-mono text-[22px] font-semibold text-[#F4F4F5] leading-none">
                    <NumberFlow
                      animated={!prefersReducedMotion}
                      value={Math.round(
                        (tierMode === "free"
                          ? activeFree.ram_mb
                          : activePaid.ram_mb) / 1024,
                      )}
                    />
                    <span className="text-[12px] text-[#A1A1AA] ml-1">GB</span>
                  </div>
                </div>

                <div className="vx-cell p-4">
                  <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1.5">
                    RYZEN VCPU
                  </div>
                  <div className="vx-mono text-[22px] font-semibold text-[#F4F4F5] leading-none">
                    <NumberFlow
                      animated={!prefersReducedMotion}
                      value={tierMode === "free" ? activeFree.cpu : activePaid.cpu}
                    />
                    <span className="text-[12px] text-[#A1A1AA] ml-1">cores</span>
                  </div>
                </div>

                <div className="vx-cell p-4">
                  <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1.5">
                    NVME GEN4
                  </div>
                  <div className="vx-mono text-[22px] font-semibold text-[#F4F4F5] leading-none">
                    <NumberFlow
                      animated={!prefersReducedMotion}
                      value={
                        tierMode === "free"
                          ? activeFree.disk_gb
                          : activePaid.disk_gb
                      }
                    />
                    <span className="text-[12px] text-[#A1A1AA] ml-1">GB</span>
                  </div>
                </div>

                <div className="vx-cell p-4">
                  <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1.5">
                    {tierMode === "free" ? "BOLTS / 30D" : "USD / MO"}
                  </div>
                  <div
                    className={`vx-mono text-[22px] font-semibold leading-none inline-flex items-center gap-1.5 ${
                      tierMode === "free" ? "text-[#F59E0B]" : "text-[#F4F4F5]"
                    }`}
                  >
                    {tierMode === "free" ? (
                      <>
                        <BoltMark className="w-4 h-4 text-[#F59E0B]" />
                        <NumberFlow
                          animated={!prefersReducedMotion}
                          value={activeFree.bolts}
                        />
                      </>
                    ) : (
                      <>
                        $
                        <NumberFlow
                          animated={!prefersReducedMotion}
                          value={activePaid.price_usd}
                        />
                        <span className="text-[12px] text-[#A1A1AA]">/mo</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Upfront Free Limits Strip Directly Under Spec Strip */}
              <FreeLimitsStrip mode={tierMode} className="border-t-0 mb-6" />

              {/* Monochrome OS Strip With Text Labels */}
              <div className="py-3.5 border-y border-[rgba(255,255,255,0.08)] mb-6">
                <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-2.5">
                  SUPPORTED OS TEMPLATES
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {OS_TEMPLATES.filter(
                    (o) => !o.paidOnly || tierMode === "paid",
                  ).map((os) => (
                    <span
                      key={os.slug}
                      className="inline-flex items-center gap-1.5 text-[12.5px] text-[#E4E4E7]"
                    >
                      <BrandIcon
                        slug={os.slug}
                        alt={os.label}
                        monochrome
                        className="w-3.5 h-3.5 opacity-85"
                      />
                      <span>{os.label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3">
              <Link
                href="/vertex/plans"
                className="btn-primary vx-btn-primary-sm w-full sm:w-auto"
              >
                Explore all {totalPlansCount} tiers
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              {tierMode === "paid" ? (
                <button
                  type="button"
                  onClick={() => openSalesModal("paid")}
                  className="btn-secondary vx-btn-primary-sm w-full sm:w-auto"
                >
                  Order ${activePaid.price_usd}/mo in crypto
                </button>
              ) : (
                <span className="vx-mono text-[11.5px] text-[#A1A1AA]">
                  {activeFree.invites} valid Discord invites or 1–2 boosts
                </span>
              )}
            </div>
          </div>

          {/* Right Grid Cell: Flush Node Telemetry Feed */}
          <div className="vx-cell flex flex-col justify-between">
            <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.08)] flex flex-wrap items-center justify-between gap-2">
              <div className="vx-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                CLUSTER TELEMETRY
              </div>
              <LiveSourceLabel source={source} />
            </div>

            <div className="divide-y divide-[rgba(255,255,255,0.08)] flex-1">
              {nodes.map((node) => {
                const ramPct = Math.round(node.memory_utilization_pct ?? 0);
                const diskPct = Math.round(node.disk_utilization_pct ?? 0);
                const inStock = node.in_stock;
                const iso = resolveNodeIsoCode(node);
                const region = resolveNodeRegionLabel(node);

                return (
                  <div key={node.id} className="px-6 py-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <IsoLocationBadge code={iso} />
                        <span className="text-[13.5px] font-medium text-[#F4F4F5] truncate">
                          {region}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 vx-mono text-[11px] uppercase tracking-[0.08em] text-[#E4E4E7] shrink-0">
                        {inStock && (
                          <span className="vx-status-dot" aria-hidden="true" />
                        )}
                        <span className={inStock ? "text-[#E4E4E7]" : "text-[#71717A]"}>
                          {inStock ? "IN STOCK" : "OUT OF STOCK"}
                        </span>
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center justify-between vx-mono text-[11px] mb-1.5">
                          <span className="text-[#A1A1AA]">RAM</span>
                          <span className="text-[#E4E4E7]">{ramPct}%</span>
                        </div>
                        <SegmentedMeter percent={ramPct} segments={18} />
                      </div>
                      <div>
                        <div className="flex items-center justify-between vx-mono text-[11px] mb-1.5">
                          <span className="text-[#A1A1AA]">NVMe</span>
                          <span className="text-[#E4E4E7]">{diskPct}%</span>
                        </div>
                        <SegmentedMeter percent={diskPct} segments={18} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="px-6 py-3.5 border-t border-[rgba(255,255,255,0.08)] bg-[#060607] flex items-center justify-between text-[12.5px]">
              <span className="text-[#A1A1AA]">
                Proxmox VE node capacity
              </span>
              <Link
                href="/vertex/status"
                className="text-[#F4F4F5] underline underline-offset-4 hover:text-white"
              >
                Full status page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6.3: Onboarding Pipeline (4 Flush Columns) ────────────── */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <div className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[600px]">
            <span className="vx-eyebrow">ONBOARDING</span>
            <h2 className="vx-heading-gradient vx-h2">
              From Discord invite to running server.
            </h2>
          </div>
          <a
            href={VERTEX_LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary w-full sm:w-auto self-start md:self-auto"
          >
            Open Vertex Panel
            <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" />
          </a>
        </div>

        <div className="vx-hairline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {onboardingSteps.map((step) => (
            <div
              key={step.num}
              className="vx-cell vx-cell--canvas p-6 md:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="vx-mono text-[32px] font-semibold tracking-[-0.04em] text-[#63636E] leading-none mb-5">
                  {step.num}
                </div>
                <h3 className="text-[16px] font-semibold text-[#F4F4F5] tracking-[-0.015em] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed mb-5">
                  {step.desc}
                </p>
              </div>
              <div className="pt-3 border-t border-[rgba(255,255,255,0.08)] vx-mono text-[11px] uppercase tracking-[0.08em] text-[#E4E4E7]">
                {step.meta}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 6.4: Hypervisor Automation (Asymmetric 3-Cell Grid) ───── */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <div className="space-y-[1px] bg-[rgba(255,255,255,0.08)]">
          {/* Top Full-Width Cell: 1-Click Pterodactyl over Cloudflare Tunnel */}
          <div className="bg-[#060607] p-6 md:p-9 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
            <div className="space-y-6">
              <div>
                <span className="vx-eyebrow">1-CLICK GAME PANEL</span>
                <h2 className="vx-heading-gradient vx-h2 mb-3">
                  Pterodactyl Panel and Wings through a Cloudflare Tunnel.
                </h2>
                <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed mb-5">
                  Paste a Cloudflare Zero Trust tunnel token during deploy and
                  the QEMU Guest Agent installs Nginx, MariaDB, Redis, PHP 8.3,
                  Docker, Panel, Wings and cloudflared automatically. Admin
                  credentials arrive in the dashboard and by Discord DM in about
                  5 minutes with no public IPv4 required.
                </p>
                <Link
                  href="/vertex/guides#pterodactyl"
                  className="btn-secondary w-full sm:w-auto"
                >
                  Read Pterodactyl guide
                </Link>
              </div>

              {/* Flat Horizontal 3-Stage Flow Joined by 1px Lines */}
              <div className="border border-[rgba(255,255,255,0.08)]">
                <div className="vx-hairline-grid grid-cols-1 sm:grid-cols-3">
                  <div className="vx-cell p-3.5">
                    <div className="vx-mono text-[10.5px] text-[#71717A] mb-1">
                      01 · EDGE
                    </div>
                    <div className="vx-mono text-[12px] text-[#F4F4F5]">
                      Cloudflare Edge TLS :443
                    </div>
                  </div>
                  <div className="vx-cell p-3.5">
                    <div className="vx-mono text-[10.5px] text-[#71717A] mb-1">
                      02 · TUNNEL
                    </div>
                    <div className="vx-mono text-[12px] text-[#F4F4F5]">
                      cloudflared daemon
                    </div>
                  </div>
                  <div className="vx-cell p-3.5">
                    <div className="vx-mono text-[10.5px] text-[#71717A] mb-1">
                      03 · ORIGIN
                    </div>
                    <div className="vx-mono text-[12px] text-[#F4F4F5]">
                      Panel + Wings :80 &amp; :8080
                    </div>
                  </div>
                </div>

                {/* 6 Flush Stack Manifest Cells (Text First + Small Monochrome Icon) */}
                <div className="vx-hairline-grid grid-cols-2 sm:grid-cols-3 border-t border-[rgba(255,255,255,0.08)]">
                  {PTERO_STACK.map((item) => (
                    <div
                      key={item.name}
                      className="vx-cell vx-cell--canvas px-3.5 py-2.5 flex items-center justify-between gap-2"
                    >
                      <span className="vx-mono text-[12px] text-[#E4E4E7]">
                        {item.name}
                      </span>
                      <BrandIcon
                        slug={item.slug}
                        alt={item.name}
                        monochrome
                        className="w-3.5 h-3.5 opacity-80"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Half: Large Real Cloudflare Tunnel Routes Screenshot */}
            <div className="border border-[rgba(255,255,255,0.08)] bg-[#0B0B0D]">
              <div className="h-7 px-3 border-b border-[rgba(255,255,255,0.08)] bg-[#060607] flex items-center justify-between vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#A1A1AA]">
                <span>CLOUDFLARE PUBLIC HOSTNAME ROUTES</span>
                <span className="text-[#E4E4E7]">:80 / :8080</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: "/images/guides/pterodactyl/cf-tunnel-routes.png",
                    alt: "Cloudflare Zero Trust Tunnel public hostname routes mapping panel to localhost:80 and node1 to localhost:8080",
                    title: "Cloudflare Zero Trust — Panel (:80) and Wings (:8080) Routes",
                  })
                }
                className="group relative block w-full bg-[#060607] border-0 p-0 cursor-zoom-in text-left overflow-hidden"
                aria-label="Expand Cloudflare Tunnel routes screenshot"
              >
                <img
                  src="/images/guides/pterodactyl/cf-tunnel-routes.png"
                  alt="Cloudflare Zero Trust Tunnel public hostname routes mapping panel to localhost:80 and node1 to localhost:8080"
                  width={1280}
                  height={720}
                  className="w-full h-auto object-cover bg-[#060607] transition-opacity duration-150 group-hover:opacity-95"
                />
                <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#060607]/90 border border-[rgba(255,255,255,0.16)] vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#F4F4F5] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                  Expand
                </span>
              </button>
            </div>
          </div>

          {/* Bottom 2-Column Row: Incus + VMGuard & Eon AI / CLI */}
          <div className="vx-hairline-grid grid-cols-1 lg:grid-cols-2">
            {/* Bottom-Left Cell: Incus + VMGuard */}
            <div className="vx-cell p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="vx-eyebrow">INCUS + VMGUARD</span>
                <h2 className="vx-heading-gradient text-[24px] md:text-[28px] font-semibold tracking-[-0.02em] leading-[1.15] mb-3">
                  Container hosting with automatic miner isolation.
                </h2>
                <p className="text-[14px] text-[#A1A1AA] leading-relaxed mb-5">
                  Run nested LXD/LXC containers on 32 GB to 96 GB KVM servers
                  controlled through Discord slash commands. VMGuard runs in the
                  background to isolate confirmed mining workloads without manual
                  intervention.
                </p>

                <div className="vx-table-wrap">
                  <table className="vx-table !min-w-0">
                    <thead>
                      <tr>
                        <th>Policy</th>
                        <th>Behavior</th>
                      </tr>
                    </thead>
                    <tbody>
                      {VMGUARD_POLICIES.map((row) => (
                        <tr key={row.mode}>
                          <td className="vx-mono text-[12px] text-[#F4F4F5] whitespace-nowrap">
                            {row.mode}
                          </td>
                          <td className="text-[13px] text-[#A1A1AA]">
                            {row.behavior}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <Link
                  href="/vertex/apps#incus-bot"
                  className="text-[13px] text-[#F4F4F5] underline underline-offset-4 hover:text-white"
                >
                  Read Incus + VMGuard details
                </Link>
              </div>
            </div>

            {/* Bottom-Right Cell: Eon AI and CLI */}
            <div className="vx-cell vx-cell--canvas p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="vx-eyebrow">EON AI &amp; CLI</span>
                <h2 className="vx-heading-gradient text-[24px] md:text-[28px] font-semibold tracking-[-0.02em] leading-[1.15] mb-3">
                  Support and a CLI with 10 free models.
                </h2>
                <p className="text-[14px] text-[#A1A1AA] leading-relaxed mb-5">
                  Every account includes 24/7 Discord AI support and CLI access
                  to 10 free LLM models, plus 2 Pro models unlocked on Paid
                  Dedicated IPv4 plans. Authenticate through{" "}
                  <span className="vx-mono text-[#E4E4E7]">
                    dash.vertexnodes.top/device
                  </span>
                  .
                </p>

                <div className="mb-5">
                  <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-2">
                    CLI DEVICE LOGIN
                  </div>
                  <CopyConfirmPill
                    value="eon auth login --device"
                    className="w-full"
                  />
                </div>

                <div className="border-t border-[rgba(255,255,255,0.08)] pt-4">
                  <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-2.5">
                    PROVIDERS
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
                    {EON_PROVIDERS.map((item) => (
                      <span
                        key={item.provider}
                        className="inline-flex items-center gap-1.5 text-[#E4E4E7]"
                      >
                        <span>{item.provider}</span>
                        <span className="vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#71717A]">
                          {item.tier}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <Link
                  href="/vertex/apps#eon-ai"
                  className="text-[13px] text-[#F4F4F5] underline underline-offset-4 hover:text-white"
                >
                  Read Eon AI &amp; CLI details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6.5: Reseller Estimator ──────────────────────────────── */}
      <section>
        <CommissionWebGLBanner variant="brand" />
      </section>

      {/* Accessible Click-to-Zoom Lightbox */}
      <ScreenshotLightbox item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
