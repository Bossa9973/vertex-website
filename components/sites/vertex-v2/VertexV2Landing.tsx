"use client";

import React, { useMemo, useState } from "react";
import NumberFlow from "@number-flow/react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { useVertexCatalog } from "@/lib/catalog-client";
import { formatBolts, formatRamGb } from "@/lib/utils";
import {
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  HARDWARE_SPECS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
import { CommissionWebGLBanner } from "./CommissionWebGLBanner";
import {
  BrandIcon,
  FluidPillTabs,
  IsoLocationBadge,
  SegmentedMeter,
  type BrandSlug,
} from "./VertexWebGLPrimitives";
import {
  VERTEX_V2_CONFIG,
  resolveNodeIsoCode,
  resolveNodeRegionLabel,
} from "./vertex-v2-config";
import { useVertexV2Modal } from "./VertexV2Shell";

const FEATURED_FREE_IDS = new Set([1, 2, 5, 8, 10]);

const EON_MODELS: {
  id: string;
  name: string;
  provider: string;
  tier: "FREE" | "PRO";
  cmd: string;
  output: string;
}[] = [
  {
    id: "gpt",
    name: "GPT-4o / o3-mini",
    provider: "OpenAI",
    tier: "FREE",
    cmd: "eon chat --model gpt-4o 'audit my nginx vhost'",
    output: "vhost /etc/nginx/sites-enabled/panel.conf · TLS 1.3 OK · 0 warnings",
  },
  {
    id: "claude",
    name: "Claude Sonnet",
    provider: "Anthropic",
    tier: "PRO",
    cmd: "eon chat --model claude-sonnet 'debug pterodactyl wings'",
    output: "wings.service active · sftp:2022 bound · cloudflared tunnel healthy",
  },
  {
    id: "gemini",
    name: "Gemini 2.5",
    provider: "Google",
    tier: "FREE",
    cmd: "eon chat --model gemini-2.5 'generate ufw rules'",
    output: "ufw default deny incoming · allow 22/tcp · allow 80,443 via tunnel",
  },
  {
    id: "deepseek",
    name: "DeepSeek R1",
    provider: "DeepSeek",
    tier: "FREE",
    cmd: "eon chat --model deepseek-r1 'optimize mariadb innodb'",
    output: "innodb_buffer_pool_size=2G · flush_log_at_trx_commit=2",
  },
  {
    id: "qwen",
    name: "Qwen 2.5 Coder",
    provider: "Alibaba",
    tier: "PRO",
    cmd: "eon chat --model qwen-coder 'write systemd service'",
    output: "wrote /etc/systemd/system/vertex-worker.service · Restart=always",
  },
];

const PTERO_STACK = [
  { name: "Nginx", role: "Reverse Proxy" },
  { name: "MariaDB", role: "SQL Store" },
  { name: "Redis", role: "Queue Cache" },
  { name: "PHP 8.3", role: "FPM Runtime" },
  { name: "Docker", role: "Container Engine" },
  { name: "Pterodactyl", role: "Panel + Wings" },
] as const;

const ONBOARDING_STEPS = [
  {
    num: "01",
    title: "Earn BOLTs or settle in crypto",
    desc: "Claim BOLTs via Discord invites (200 each) or boosts (3k–5k/mo), or deploy Dedicated IPv4 via crypto.",
    meta: "1,000 BOLTS OR $14/MO",
  },
  {
    num: "02",
    title: "Select region & OS image",
    desc: "Pick 13 GB to 96 GB DDR4 ECC across DE-FRA-01, US-NYC-01, or IN-BOM-01 with Linux or custom ISOs.",
    meta: "DE-FRA-01 · US-NYC-01 · IN-BOM-01",
  },
  {
    num: "03",
    title: "1-click QEMU auto-deploy",
    desc: "QEMU Guest Agent installs Pterodactyl + Wings or Incus + VMGuard automatically with live log streaming.",
    meta: "~5 MIN ZERO-SSH BOOT",
  },
  {
    num: "04",
    title: "Connect over zero-IPv4 rail",
    desc: "Reach your instance via ssh.vertexnodes.top (sish), 7-layer tmate repair, sshx, Tunnel, or noVNC.",
    meta: "SSH.VERTEXNODES.TOP",
  },
] as const;

const OS_SLUGS: { slug: BrandSlug; alt: string; paidOnly?: boolean }[] = [
  { slug: "ubuntu", alt: "Ubuntu" },
  { slug: "debian", alt: "Debian" },
  { slug: "almalinux", alt: "AlmaLinux" },
  { slug: "alpine", alt: "Alpine" },
  { slug: "archlinux", alt: "Arch Linux" },
  { slug: "windows", alt: "Windows Server", paidOnly: true },
];

export function VertexV2Landing() {
  const { openSalesModal } = useVertexV2Modal();
  const { data } = useVertexCatalog();

  const [tierMode, setTierMode] = useState<"free" | "paid">("free");
  const [selectedFreeId, setSelectedFreeId] = useState<number>(5);
  const [selectedPaidId, setSelectedPaidId] = useState<number>(102);
  const [vmGuardMode, setVmGuardMode] = useState<"terminate" | "alert">(
    "terminate",
  );
  const [selectedModel, setSelectedModel] = useState<string>("gpt");
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);

  // Hydrate live nodes from API when available; fall back to typed config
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
  const activeEonModel =
    EON_MODELS.find((m) => m.id === selectedModel) ?? EON_MODELS[0];

  const heroNodes = nodes.slice(0, 3);

  return (
    <>
      {/* ── SECTION 1: Hero Locked to 1200px Structural Spine ─────────────── */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left Hero Copy Cell */}
          <div className="p-6 md:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <Link
                href="/vertex/status"
                className="inline-flex items-center gap-2.5 vx-mono text-[11px] uppercase tracking-[0.12em] text-[#E4E4E7] hover:text-white no-underline mb-6 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0" />
                <span>
                  {operationalNodes}/{nodes.length} RYZEN 9 NODES ONLINE
                </span>
                <ArrowRight className="w-3 h-3 text-[#71717A]" />
              </Link>

              <h1 className="vx-heading-hero vx-h1-hero mb-5 max-w-[580px]">
                Bare-metal Ryzen 9 KVM, free or paid in crypto.
              </h1>

              <p className="text-[15.5px] md:text-[16.5px] leading-[1.65] text-[#A1A1AA] max-w-[520px] mb-8">
                Deploy 13 GB to 96 GB DDR4 ECC Proxmox KVM servers across{" "}
                <span className="vx-mono text-[#E4E4E7]">DE-FRA-01</span>,{" "}
                <span className="vx-mono text-[#E4E4E7]">US-NYC-01</span>, and{" "}
                <span className="vx-mono text-[#E4E4E7]">IN-BOM-01</span>. Earn
                compute via Discord BOLTs or settle Dedicated IPv4 in crypto
                from $14/mo.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-10">
                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Create free server
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <Link href="/vertex/plans" className="btn-secondary">
                  Compare all 14 plans
                  <ArrowRight className="w-4 h-4 text-[#A1A1AA]" />
                </Link>
              </div>
            </div>

            <div className="pt-5 border-t border-[rgba(255,255,255,0.08)]">
              <div className="vx-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A] mb-2.5">
                HARDWARE &amp; AUTOMATION STACK
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 vx-mono text-[12px] text-[#E4E4E7]">
                <span>RYZEN 9 5950X</span>
                <span className="text-[#71717A]">/</span>
                <span>PROXMOX KVM</span>
                <span className="text-[#71717A]">/</span>
                <span>CLOUDFLARE TUNNEL</span>
                <span className="text-[#71717A]">/</span>
                <span>PTERODACTYL</span>
                <span className="text-[#71717A]">/</span>
                <span>DOCKER</span>
              </div>
            </div>
          </div>

          {/* Right Hero Cell: Flush 1px-Bordered Live Panel Frame Bleeding to Spine */}
          <div className="border-t lg:border-t-0 lg:border-l border-[rgba(255,255,255,0.08)] bg-[#0B0B0D] flex flex-col justify-between">
            {/* Minimal 28px Monospace Header Bar */}
            <div className="h-7 px-3 border-b border-[rgba(255,255,255,0.08)] bg-[#060607] flex items-center justify-between">
              <span className="vx-mono text-[11px] text-[#A1A1AA] truncate">
                dash.vertexnodes.top/deploy
              </span>
              <span className="inline-flex items-center gap-1.5 vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#E4E4E7] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                LIVE PANEL
              </span>
            </div>

            {/* Sharp High-DPI Panel Screenshot with Click-to-Zoom Lightbox */}
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  src: "/images/guides/pterodactyl/deploy-status-ready.jpg",
                  alt: "Vertex Panel 1-click Pterodactyl Auto-Deploy completion view",
                  title: "Vertex Panel — Live Pterodactyl + Wings Auto-Deploy",
                })
              }
              className="group relative block w-full flex-1 bg-[#060607] overflow-hidden cursor-zoom-in border-0 p-0 text-left"
              aria-label="Zoom Vertex Panel screenshot"
            >
              <img
                src="/images/guides/pterodactyl/deploy-status-ready.jpg"
                alt="Vertex Panel 1-click Pterodactyl Auto-Deploy completion view"
                className="w-full h-full max-h-[400px] object-contain bg-[#060607] transition-opacity duration-200 group-hover:opacity-95"
              />
              <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#060607]/90 border border-[rgba(255,255,255,0.16)] vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#F4F4F5] opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3 h-3" />
                Expand
              </span>
            </button>

            {/* Flush 3-Cell ISO Location Bar */}
            <div className="grid grid-cols-3 gap-[1px] bg-[rgba(255,255,255,0.08)] border-t border-[rgba(255,255,255,0.08)]">
              {heroNodes.map((node) => {
                const iso = resolveNodeIsoCode(node);
                const online = node.status === "operational";
                return (
                  <div
                    key={node.id}
                    className="bg-[#0B0B0D] px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="vx-mono text-[11.5px] font-medium text-[#E4E4E7] truncate">
                      {iso}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        online ? "bg-[#22C55E]" : "bg-[#71717A]"
                      }`}
                      title={online ? "Online" : node.status}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: Flattened Compute Configurator + Cluster Telemetry ─── */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        {/* Header Row */}
        <div className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[600px]">
            <span className="eyebrow-tag">BARE-METAL COMPUTE FLEET</span>
            <h2 className="vx-heading-gradient vx-h2">
              13 GB to 96 GB DDR4 ECC. Same silicon on every tier.
            </h2>
          </div>

          <FluidPillTabs
            value={tierMode}
            onChange={setTierMode}
            tabs={[
              { id: "free", label: "Free · BOLTs", badge: String(freePlans.length) },
              {
                id: "paid",
                label: "Paid · Dedicated IPv4",
                badge: String(paidPlans.length),
              },
            ]}
          />
        </div>

        {/* Flush 1px-Divided Configurator & Node Telemetry */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-[1px] bg-[rgba(255,255,255,0.08)]">
          {/* Left Grid Cell: Flattened Configurator */}
          <div className="bg-[#060607] p-6 md:p-8 flex flex-col justify-between">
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
                        className={`px-3.5 py-2 rounded-[4px] vx-mono text-[12.5px] font-medium border transition-colors cursor-pointer ${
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
                        className={`px-3.5 py-2 rounded-[4px] vx-mono text-[12.5px] font-medium border transition-colors cursor-pointer ${
                          activePaid.id === plan.id
                            ? "bg-[#F4F4F5] border-[#F4F4F5] text-[#060607]"
                            : "bg-[#0B0B0D] border-[rgba(255,255,255,0.12)] text-[#A1A1AA] hover:text-[#F4F4F5] hover:border-[rgba(255,255,255,0.24)]"
                        }`}
                      >
                        {plan.name} · {formatRamGb(plan.ram_mb)}
                      </button>
                    ))}
              </div>

              {/* Single Flush 1px-Divided 4-Cell Spec Strip (No Nested Cards) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)] mb-6">
                <div className="bg-[#0B0B0D] p-4">
                  <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1.5">
                    DDR4 ECC RAM
                  </div>
                  <div className="vx-mono text-[22px] font-semibold text-[#F4F4F5] leading-none">
                    <NumberFlow
                      value={Math.round(
                        (tierMode === "free"
                          ? activeFree.ram_mb
                          : activePaid.ram_mb) / 1024,
                      )}
                    />
                    <span className="text-[12px] text-[#A1A1AA] ml-1">GB</span>
                  </div>
                </div>

                <div className="bg-[#0B0B0D] p-4">
                  <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1.5">
                    RYZEN VCPU
                  </div>
                  <div className="vx-mono text-[22px] font-semibold text-[#F4F4F5] leading-none">
                    <NumberFlow
                      value={tierMode === "free" ? activeFree.cpu : activePaid.cpu}
                    />
                    <span className="text-[12px] text-[#A1A1AA] ml-1">cores</span>
                  </div>
                </div>

                <div className="bg-[#0B0B0D] p-4">
                  <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1.5">
                    NVME GEN4
                  </div>
                  <div className="vx-mono text-[22px] font-semibold text-[#F4F4F5] leading-none">
                    <NumberFlow
                      value={
                        tierMode === "free"
                          ? activeFree.disk_gb
                          : activePaid.disk_gb
                      }
                    />
                    <span className="text-[12px] text-[#A1A1AA] ml-1">GB</span>
                  </div>
                </div>

                <div className="bg-[#0B0B0D] p-4">
                  <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1.5">
                    {tierMode === "free" ? "MONTHLY BOLTS" : "CRYPTO PRICE"}
                  </div>
                  <div className="vx-mono text-[22px] font-semibold text-[#E4E4E7] leading-none">
                    {tierMode === "free" ? (
                      <NumberFlow value={activeFree.bolts} />
                    ) : (
                      <>
                        $<NumberFlow value={activePaid.price_usd} />
                        <span className="text-[12px] text-[#A1A1AA]">/mo</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Supported Images & Network Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 py-3.5 border-y border-[rgba(255,255,255,0.08)] mb-6">
                <span className="text-[13px] text-[#A1A1AA]">
                  {tierMode === "free"
                    ? "Zero-IPv4 NAT + Tunnel · 72h check · Linux images"
                    : "Dedicated IPv4 · Zero 72h checks · Linux, Windows & custom ISOs"}
                </span>
                <div className="flex items-center gap-2.5">
                  {OS_SLUGS.filter((o) => !o.paidOnly || tierMode === "paid").map(
                    (os) => (
                      <BrandIcon
                        key={os.slug}
                        slug={os.slug}
                        alt={os.alt}
                        className="w-4 h-4 opacity-85"
                      />
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="vx-mono text-[12px] text-[#E4E4E7]">
                {tierMode === "free"
                  ? `${formatBolts(activeFree.bolts)} BOLTs / 30d · Up to 2 free VMs`
                  : "Unrestricted TCP/UDP ports · Crypto settlement"}
              </span>
              {tierMode === "free" ? (
                <Link href="/vertex/plans" className="btn-primary vx-btn-primary-sm">
                  Explore all 14 tiers
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => openSalesModal("paid")}
                  className="btn-primary vx-btn-primary-sm"
                >
                  Order ${activePaid.price_usd}/mo in crypto
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Grid Cell: Flush Node Telemetry Feed */}
          <div className="bg-[#0B0B0D] flex flex-col justify-between">
            <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between">
              <div>
                <div className="vx-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  LIVE CLUSTER TELEMETRY
                </div>
                <div className="text-[13.5px] font-medium text-[#E4E4E7] mt-0.5">
                  {HARDWARE_SPECS.cpuModel} · {HARDWARE_SPECS.hypervisor}
                </div>
              </div>
              <div className="inline-flex items-center gap-2 vx-mono text-[11px] uppercase tracking-[0.08em] text-[#E4E4E7]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                {operationalNodes}/{nodes.length} ONLINE
              </div>
            </div>

            <div className="divide-y divide-[rgba(255,255,255,0.08)] flex-1">
              {nodes.map((node) => {
                const ramPct = Math.round(node.memory_utilization_pct ?? 62);
                const diskPct = Math.round(node.disk_utilization_pct ?? 51);
                const inStock = node.in_stock;
                const iso = resolveNodeIsoCode(node);
                const region = resolveNodeRegionLabel(node);

                return (
                  <div key={node.id} className="px-6 py-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <IsoLocationBadge code={iso} />
                        <span className="text-[13.5px] font-medium text-[#F4F4F5] truncate">
                          {node.name}
                        </span>
                        <span className="text-[12px] text-[#A1A1AA] hidden sm:inline truncate">
                          {region}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 vx-mono text-[11px] uppercase tracking-[0.08em] text-[#E4E4E7] shrink-0">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            inStock ? "bg-[#22C55E]" : "bg-[#71717A]"
                          }`}
                        />
                        {inStock ? "IN_STOCK" : "WAITLIST"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center justify-between vx-mono text-[11px] mb-1.5">
                          <span className="text-[#A1A1AA]">DDR4 ECC</span>
                          <span className="text-[#E4E4E7]">{ramPct}%</span>
                        </div>
                        <SegmentedMeter percent={ramPct} segments={18} />
                      </div>
                      <div>
                        <div className="flex items-center justify-between vx-mono text-[11px] mb-1.5">
                          <span className="text-[#A1A1AA]">NVME GEN4</span>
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
                Real-time Proxmox VE capacity feed
              </span>
              <Link
                href="/vertex/status"
                className="inline-flex items-center gap-1 vx-mono text-[11.5px] uppercase tracking-[0.08em] text-[#F4F4F5] hover:underline no-underline"
              >
                Full status <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: 4-Step Pipeline Bar (Zero Decorative Icon Clutter) ─── */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <div className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[600px]">
            <span className="eyebrow-tag">ZERO-FRICTION ONBOARDING</span>
            <h2 className="vx-heading-gradient vx-h2">
              From Discord join to bare-metal KVM in minutes.
            </h2>
          </div>
          <a
            href={VERTEX_LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary self-start md:self-auto"
          >
            Open Vertex Panel
            <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[rgba(255,255,255,0.08)]">
          {ONBOARDING_STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-[#060607] p-6 md:p-7 flex flex-col justify-between"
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

      {/* ── SECTION 4: Asymmetric 3-Cell Bento Grid (Zero Zig-Zag Rows) ───── */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <div className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)]">
          <div className="max-w-[640px]">
            <span className="eyebrow-tag">HYPERVISOR AUTOMATION</span>
            <h2 className="vx-heading-gradient vx-h2 mb-3">
              Production KVM without the hyperscaler bill.
            </h2>
            <p className="text-[15px] text-[#A1A1AA] leading-relaxed">
              Every Vertex server pairs bare-metal Ryzen 9 5950X compute with
              QEMU Guest Agent automation, VMGuard nested defense, and Eon AI
              tooling.
            </p>
          </div>
        </div>

        {/* 1px-Divided Asymmetric Bento: Top Full-Width Cell + Bottom 2 Columns */}
        <div className="space-y-[1px] bg-[rgba(255,255,255,0.08)]">
          {/* Top Full-Width Cell: 1-Click Pterodactyl Node-to-Tunnel Schematic */}
          <div className="bg-[#060607] p-6 md:p-9 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 items-center">
            <div>
              <span className="eyebrow-tag">01 / 1-CLICK GAME PANEL STACK</span>
              <h3 className="text-[24px] md:text-[28px] font-semibold text-[#F4F4F5] tracking-[-0.02em] leading-tight mb-3">
                1-Click Pterodactyl over Cloudflare Tunnel
              </h3>
              <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed mb-6">
                Paste your Cloudflare Zero Trust tunnel token during VM
                creation. QEMU Guest Agent installs Nginx, MariaDB, Redis, PHP
                8.3, Docker, Panel, Wings, and cloudflared automatically—no
                public IPv4 required.
              </p>
              <Link href="/vertex/guides#pterodactyl" className="btn-secondary">
                Read Pterodactyl guide
                <ArrowRight className="w-4 h-4 text-[#A1A1AA]" />
              </Link>
            </div>

            {/* Monochrome Node-to-Tunnel Deployment Schematic */}
            <div className="border border-[rgba(255,255,255,0.08)] bg-[#0B0B0D]">
              <div className="px-4 py-2.5 border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between vx-mono text-[11px] uppercase tracking-[0.08em]">
                <span className="text-[#71717A]">
                  QEMU GUEST AGENT · AUTO-PROVISION TOPOLOGY
                </span>
                <span className="text-[#E4E4E7]">~5 MIN BOOT</span>
              </div>

              {/* 3-Stage Node-to-Tunnel Pipeline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-[1px] bg-[rgba(255,255,255,0.08)] border-b border-[rgba(255,255,255,0.08)]">
                <div className="bg-[#060607] p-4">
                  <div className="vx-mono text-[10.5px] text-[#71717A] mb-1">
                    STAGE 01
                  </div>
                  <div className="text-[13.5px] font-semibold text-[#F4F4F5]">
                    Cloudflare Edge TLS
                  </div>
                  <div className="vx-mono text-[11.5px] text-[#A1A1AA] mt-1">
                    HTTPS :443 → Zero Trust
                  </div>
                </div>
                <div className="bg-[#060607] p-4">
                  <div className="vx-mono text-[10.5px] text-[#71717A] mb-1">
                    STAGE 02
                  </div>
                  <div className="text-[13.5px] font-semibold text-[#F4F4F5]">
                    cloudflared Daemon
                  </div>
                  <div className="vx-mono text-[11.5px] text-[#A1A1AA] mt-1">
                    Outbound Zero-IPv4 Tunnel
                  </div>
                </div>
                <div className="bg-[#060607] p-4">
                  <div className="vx-mono text-[10.5px] text-[#71717A] mb-1">
                    STAGE 03
                  </div>
                  <div className="text-[13.5px] font-semibold text-[#F4F4F5]">
                    Panel + Wings Live
                  </div>
                  <div className="vx-mono text-[11.5px] text-[#A1A1AA] mt-1">
                    localhost:80 &amp; :8080
                  </div>
                </div>
              </div>

              {/* Stack Manifest Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-[1px] bg-[rgba(255,255,255,0.08)]">
                {PTERO_STACK.map((item) => (
                  <div key={item.name} className="bg-[#0B0B0D] px-3 py-2.5">
                    <div className="text-[12px] font-medium text-[#E4E4E7]">
                      {item.name}
                    </div>
                    <div className="vx-mono text-[10px] text-[#71717A]">
                      {item.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom 2-Column Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)]">
            {/* Bottom-Left Cell: Incus Containers + VMGuard Tabular Telemetry */}
            <div className="bg-[#0B0B0D] p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="eyebrow-tag">02 / NESTED CONTAINER DEFENSE</span>
                <h3 className="text-[22px] md:text-[24px] font-semibold text-[#F4F4F5] tracking-[-0.02em] mb-2.5">
                  Incus Containers + VMGuard Defense
                </h3>
                <p className="text-[14px] text-[#A1A1AA] leading-relaxed mb-5">
                  Turn 32 GB to 96 GB KVM servers into nested Discord-managed
                  container hosts. VMGuard monitors Stratum ports and CPU
                  anomalies to isolate confirmed crypto-miners automatically.
                </p>

                {/* Tabular Telemetry Readout (Zero Glowing Sparklines) */}
                <div className="border border-[rgba(255,255,255,0.08)] bg-[#060607]">
                  <div className="px-3.5 py-2 border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between vx-mono text-[10.5px] uppercase tracking-[0.08em] text-[#71717A]">
                    <span>VMGUARD KERNEL &amp; STRATUM TELEMETRY</span>
                    <span className="text-[#E4E4E7]">
                      {vmGuardMode === "terminate" ? "ENFORCE" : "AUDIT"}
                    </span>
                  </div>
                  <table className="w-full border-collapse text-left">
                    <tbody className="divide-y divide-[rgba(255,255,255,0.08)] vx-mono text-[12px]">
                      <tr>
                        <td className="px-3.5 py-2 text-[#A1A1AA]">
                          Stratum Port Heuristic
                        </td>
                        <td className="px-3.5 py-2 text-[#E4E4E7] text-right">
                          3333 / 4444 / 14444 TCP
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-2 text-[#A1A1AA]">
                          Mitigation Latency
                        </td>
                        <td className="px-3.5 py-2 text-[#E4E4E7] text-right">
                          {vmGuardMode === "terminate" ? "180 ms (Auto-Stop)" : "Webhook Alert"}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-2 text-[#A1A1AA]">
                          Kernel Isolation
                        </td>
                        <td className="px-3.5 py-2 text-[#E4E4E7] text-right">
                          Incus cgroupv2 + AppArmor
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-2 text-[#A1A1AA]">
                          Active Enforcement Policy
                        </td>
                        <td className="px-3.5 py-2 text-[#F4F4F5] text-right font-medium">
                          {vmGuardMode === "terminate"
                            ? "TERMINATE_CONFIRMED"
                            : "ALERT_ONLY"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="inline-flex gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.12)] rounded-[4px] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setVmGuardMode("terminate")}
                    className={`px-3 py-1.5 vx-mono text-[11px] cursor-pointer border-0 transition-colors ${
                      vmGuardMode === "terminate"
                        ? "bg-[#F4F4F5] text-[#060607] font-medium"
                        : "bg-[#060607] text-[#A1A1AA] hover:text-[#F4F4F5]"
                    }`}
                  >
                    TERMINATE_CONFIRMED
                  </button>
                  <button
                    type="button"
                    onClick={() => setVmGuardMode("alert")}
                    className={`px-3 py-1.5 vx-mono text-[11px] cursor-pointer border-0 transition-colors ${
                      vmGuardMode === "alert"
                        ? "bg-[#F4F4F5] text-[#060607] font-medium"
                        : "bg-[#060607] text-[#A1A1AA] hover:text-[#F4F4F5]"
                    }`}
                  >
                    ALERT_ONLY
                  </button>
                </div>

                <Link
                  href="/vertex/apps#incus-bot"
                  className="vx-mono text-[11.5px] uppercase tracking-[0.08em] text-[#E4E4E7] hover:text-white no-underline inline-flex items-center gap-1"
                >
                  Explore Incus <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Bottom-Right Cell: Minimal Monospace Eon 24/7 AI & CLI Terminal */}
            <div className="bg-[#060607] p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="eyebrow-tag">03 / DEVELOPER AI &amp; CLI</span>
                <h3 className="text-[22px] md:text-[24px] font-semibold text-[#F4F4F5] tracking-[-0.02em] mb-2.5">
                  Eon 24/7 AI support &amp; CLI
                </h3>
                <p className="text-[14px] text-[#A1A1AA] leading-relaxed mb-5">
                  Instant troubleshooting in Discord plus OAuth{" "}
                  <code className="vx-mono text-[#E4E4E7]">/device</code> CLI
                  access to 10 free LLM models, with +2 Pro models unlocked
                  automatically on Paid Dedicated IPv4 plans.
                </p>

                {/* Sharp 4px Provider Tabs */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {EON_MODELS.map((m) => {
                    const active = selectedModel === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedModel(m.id)}
                        className={`px-2.5 py-1.5 rounded-[4px] border vx-mono text-[11px] transition-colors cursor-pointer ${
                          active
                            ? "bg-[#F4F4F5] border-[#F4F4F5] text-[#060607] font-medium"
                            : "bg-[#0B0B0D] border-[rgba(255,255,255,0.12)] text-[#A1A1AA] hover:text-[#F4F4F5]"
                        }`}
                      >
                        {m.provider} · {m.tier}
                      </button>
                    );
                  })}
                </div>

                {/* Minimal Monospace Terminal Block */}
                <div className="border border-[rgba(255,255,255,0.08)] bg-[#0B0B0D] p-4 vx-mono text-[12px] space-y-2">
                  <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.08em] text-[#71717A] pb-2 border-b border-[rgba(255,255,255,0.08)]">
                    <span>EON CLI · DASH.VERTEXNODES.TOP/DEVICE</span>
                    <span className="text-[#E4E4E7]">{activeEonModel.name}</span>
                  </div>
                  <div className="text-[#F4F4F5] break-all">
                    $ {activeEonModel.cmd}
                  </div>
                  <div className="text-[#A1A1AA] break-all">
                    &gt; {activeEonModel.output}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="vx-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                  {activeEonModel.tier === "PRO"
                    ? "UNLOCKED WITH PAID IPV4"
                    : "INCLUDED ON FREE BOLTS"}
                </span>
                <Link
                  href="/vertex/apps#eon-ai"
                  className="vx-mono text-[11.5px] uppercase tracking-[0.08em] text-[#E4E4E7] hover:text-white no-underline inline-flex items-center gap-1"
                >
                  Explore Eon CLI <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: Bare-Metal Reseller Resource Estimator ─────────────── */}
      <section>
        <CommissionWebGLBanner variant="brand" />
      </section>

      {/* Click-to-Zoom Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-[4px] border border-[rgba(255,255,255,0.16)] bg-[#0B0B0D] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[rgba(255,255,255,0.08)]">
              <span className="vx-mono text-[12px] text-[#E4E4E7]">
                {lightbox.title}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="w-7 h-7 rounded-[4px] border border-[rgba(255,255,255,0.12)] bg-[#111114] text-[#A1A1AA] hover:text-[#F4F4F5] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-[#060607] flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[78vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
