"use client";

import React, { useMemo, useRef, useState } from "react";
import NumberFlow from "@number-flow/react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  Globe,
  HardDrive,
  Maximize2,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { useVertexCatalog } from "@/lib/catalog-client";
import { formatBolts, formatRamGb } from "@/lib/utils";
import {
  FALLBACK_NODES,
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  HARDWARE_SPECS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
import { CommissionWebGLBanner } from "./CommissionWebGLBanner";
import {
  BrandIcon,
  FluidPillTabs,
  LiquidMetalButton,
  RegionFlag,
  SegmentedMeter,
  SpotlightSurface,
  VertexShaderCanvas,
  type BrandSlug,
} from "./VertexWebGLPrimitives";
import { useVertexV2Modal } from "./VertexV2Shell";

const FEATURED_FREE_IDS = new Set([1, 2, 5, 8, 10]);

const EON_MODELS: {
  id: string;
  name: string;
  provider: string;
  slug: BrandSlug;
  tier: "Free" | "Pro";
  cmd: string;
}[] = [
    {
      id: "gpt",
      name: "GPT-4o / o3-mini",
      provider: "OpenAI",
      slug: "openai",
      tier: "Free",
      cmd: "eon chat --model gpt-4o 'audit my nginx vhost'",
    },
    {
      id: "claude",
      name: "Claude Sonnet",
      provider: "Anthropic",
      slug: "claude",
      tier: "Pro",
      cmd: "eon chat --model claude-sonnet 'debug pterodactyl wings'",
    },
    {
      id: "gemini",
      name: "Gemini 2.5",
      provider: "Google",
      slug: "gemini",
      tier: "Free",
      cmd: "eon chat --model gemini-2.5 'generate ufw rules'",
    },
    {
      id: "deepseek",
      name: "DeepSeek R1",
      provider: "DeepSeek",
      slug: "deepseek",
      tier: "Free",
      cmd: "eon chat --model deepseek-r1 'optimize mariadb innodb'",
    },
    {
      id: "qwen",
      name: "Qwen 2.5 Coder",
      provider: "Alibaba",
      slug: "qwen",
      tier: "Pro",
      cmd: "eon chat --model qwen-coder 'write systemd service'",
    },
  ];

const STACK_LOGOS: { name: string; slug: BrandSlug; role: string }[] = [
  { name: "Nginx", slug: "nginx", role: "Proxy" },
  { name: "MariaDB", slug: "mariadb", role: "SQL" },
  { name: "Redis", slug: "redis", role: "Cache" },
  { name: "PHP 8.3", slug: "php", role: "Runtime" },
  { name: "Docker", slug: "docker", role: "Engine" },
  { name: "Pterodactyl", slug: "pterodactyl", role: "Panel + Wings" },
];

const ONBOARDING_STEPS = [
  {
    num: "01",
    title: "Earn BOLTs or pay in crypto",
    desc: "Claim BOLTs via Discord invites (200 each) or server boosts (3k–5k/mo), or settle Dedicated IPv4 in crypto.",
    meta: "1,000 BOLTs or $14/mo",
  },
  {
    num: "02",
    title: "Pick region & OS image",
    desc: "Select 13 GB to 96 GB DDR4 ECC across Frankfurt, New York, or Singapore with Linux templates or custom ISOs.",
    meta: "DE · US · SG bare-metal",
  },
  {
    num: "03",
    title: "1-click QEMU auto-deploy",
    desc: "Hypervisor-driven QEMU Guest Agent installs Pterodactyl + Wings or Incus + VMGuard automatically.",
    meta: "~5 min zero-SSH boot",
  },
  {
    num: "04",
    title: "Connect from anywhere",
    desc: "Reach your VM over ssh.vertexnodes.top (sish), 7-layer tmate repair, sshx, Cloudflare Tunnel, or browser noVNC.",
    meta: "ssh.vertexnodes.top",
  },
] as const;

/* ── Scroll-Driven Solid Step-by-Step 4-Step Onboarding Timeline ─────────── */
function ScrollOnboardingTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [reachedStep, setReachedStep] = useState(1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "center 42%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v >= 0.82) setReachedStep(4);
    else if (v >= 0.54) setReachedStep(3);
    else if (v >= 0.25) setReachedStep(2);
    else setReachedStep(1);
  });

  const activeCount = reduced ? 4 : reachedStep;

  return (
    <div ref={sectionRef} className="relative">
      {/* Desktop Continuous Solid Progress Rail */}
      <div className="hidden lg:block relative mb-9">
        {/* Labels sitting cleanly ABOVE the solid rail */}
        <div className="grid grid-cols-4 gap-8 mb-3">
          {ONBOARDING_STEPS.map((step, idx) => {
            const lit = idx + 1 <= activeCount;
            return (
              <span
                key={`lbl-${step.num}`}
                className={`vx-mono text-[11.5px] tracking-wide transition-colors duration-300 ${
                  lit ? "text-blue-300 font-semibold" : "text-neutral-600"
                }`}
              >
                STEP {step.num}
              </span>
            );
          })}
        </div>

        {/* Continuous Solid Rail + 4 Circular Nodes (zero text overlap) */}
        <div className="relative h-5 flex items-center">
          <div
            aria-hidden="true"
            className="absolute left-2 right-2 top-1/2 -translate-y-1/2 h-[2px] bg-neutral-800/90 rounded-full overflow-hidden"
          >
            <motion.div
              style={{
                scaleX: reduced ? 1 : smoothProgress,
                transformOrigin: "left",
              }}
              className="h-full w-full bg-gradient-to-r from-blue-600 via-blue-400 to-emerald-400 shadow-[0_0_12px_rgba(59,130,246,0.75)]"
            />
          </div>

          <div className="grid grid-cols-4 gap-8 w-full relative z-10">
            {ONBOARDING_STEPS.map((step, idx) => {
              const lit = idx + 1 <= activeCount;
              return (
                <div key={step.num} className="flex items-center">
                  <span
                    className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                      lit
                        ? "bg-blue-500 border-blue-200 shadow-[0_0_16px_rgba(59,130,246,0.95)] scale-110"
                        : "bg-neutral-950 border-neutral-700"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Open Borderless Columns (Zero Boxed Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
        {ONBOARDING_STEPS.map((step, idx) => {
          const lit = idx + 1 <= activeCount;
          return (
            <div
              key={step.num}
              className={`relative pl-5 lg:pl-0 border-l lg:border-l-0 transition-opacity duration-300 ${
                lit
                  ? "border-blue-500 opacity-100"
                  : "border-neutral-800 opacity-75 lg:opacity-60"
              }`}
            >
              {/* Brand / Distro / Crypto Icon Row */}
              <div className="flex items-center gap-2 mb-4 min-h-[22px]">
                {idx === 0 && (
                  <>
                    <BrandIcon slug="discord" alt="Discord" className="w-4 h-4" />
                    <BrandIcon slug="tether" alt="USDT" className="w-4 h-4" />
                    <BrandIcon slug="solana" alt="Solana" className="w-4 h-4" />
                    <BrandIcon slug="bitcoin" alt="Bitcoin" className="w-4 h-4" />
                  </>
                )}
                {idx === 1 && (
                  <>
                    <RegionFlag code="DE" />
                    <RegionFlag code="US" />
                    <RegionFlag code="SG" />
                    <span className="w-px h-3.5 bg-neutral-800 mx-0.5" />
                    <BrandIcon slug="ubuntu" alt="Ubuntu" className="w-4 h-4" />
                    <BrandIcon slug="debian" alt="Debian" className="w-4 h-4" />
                    <BrandIcon slug="windows" alt="Windows" className="w-4 h-4" />
                  </>
                )}
                {idx === 2 && (
                  <>
                    <BrandIcon slug="cloudflare" alt="Cloudflare" className="w-4 h-4" />
                    <BrandIcon slug="docker" alt="Docker" className="w-4 h-4" />
                    <BrandIcon slug="pterodactyl" alt="Pterodactyl" className="w-4 h-4" />
                  </>
                )}
                {idx === 3 && (
                  <>
                    <BrandIcon slug="bash" alt="Bash" className="w-4 h-4" />
                    <Terminal className="w-4 h-4 text-emerald-400" />
                  </>
                )}
              </div>

              <h3 className="text-[17px] font-semibold text-white mb-2 tracking-[-0.015em]">
                {step.title}
              </h3>
              <p className="text-[14px] text-neutral-400 leading-relaxed mb-3.5">
                {step.desc}
              </p>
              <div className="vx-mono text-[12px] text-neutral-500">
                {step.meta}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Scroll-Driven Solid Step-by-Step Pterodactyl Installer Visual ───────── */
function PterodactylScrollPipeline() {
  const pipeRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(1);

  const { scrollYProgress } = useScroll({
    target: pipeRef,
    offset: ["start 85%", "center 46%"],
  });
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v >= 0.72) setStage(3);
    else if (v >= 0.35) setStage(2);
    else setStage(1);
  });

  const activeStage = reduced ? 3 : stage;

  const stages = [
    {
      idx: 1,
      title: "Edge TLS",
      sub: "HTTPS :443",
      icon: <BrandIcon slug="cloudflare" alt="Cloudflare" className="w-4 h-4" />,
    },
    {
      idx: 2,
      title: "cloudflared",
      sub: "Zero-IPv4 tunnel",
      icon: <BrandIcon slug="proxmox" alt="Proxmox" className="w-4 h-4" />,
    },
    {
      idx: 3,
      title: "Panel + Wings",
      sub: ":80 & :8080 live",
      icon: <BrandIcon slug="pterodactyl" alt="Pterodactyl" className="w-4 h-4" />,
    },
  ];

  return (
    <div ref={pipeRef} className="relative py-4">
      {/* Subtle Ambient Aura on Open Canvas (Runpod Style) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(37,99,235,0.16) 0%, rgba(16,185,129,0.06) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 space-y-8">
        {/* Top Metadata Line */}
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="inline-flex items-center gap-2 text-neutral-300 font-medium">
            <BrandIcon slug="cloudflare" alt="Cloudflare" className="w-4 h-4" />
            QEMU Guest Agent · Auto-Provision Pipeline
          </span>
          <span className="vx-mono text-[11.5px] text-emerald-400">
            Stage {activeStage}/3
          </span>
        </div>

        {/* Continuous Solid Animated Step-by-Step Progress Bar */}
        <div className="relative pt-2">
          {/* Background Track & Solid Scroll-Animated Fill */}
          <div
            aria-hidden="true"
            className="absolute left-5 right-5 top-[22px] h-[2px] bg-neutral-800 rounded-full overflow-hidden"
          >
            <motion.div
              style={{
                scaleX: reduced ? 1 : smoothScale,
                transformOrigin: "left",
              }}
              className="h-full w-full bg-gradient-to-r from-orange-400 via-blue-500 to-emerald-400 shadow-[0_0_14px_rgba(59,130,246,0.85)]"
            />
          </div>

          {/* 3 Milestone Nodes */}
          <div className="relative z-10 grid grid-cols-3 gap-3">
            {stages.map((s) => {
              const lit = s.idx <= activeStage;
              return (
                <div
                  key={s.idx}
                  className={`flex flex-col ${
                    s.idx === 1
                      ? "items-start text-left"
                      : s.idx === 2
                        ? "items-center text-center"
                        : "items-end text-right"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 mb-3 ${
                      lit
                        ? "bg-neutral-950 border-blue-400 shadow-[0_0_18px_rgba(37,99,235,0.55)] scale-105"
                        : "bg-black border-neutral-800 opacity-55"
                    }`}
                  >
                    {s.icon}
                  </div>
                  <div
                    className={`text-[13px] font-semibold transition-colors duration-300 ${
                      lit ? "text-white" : "text-neutral-500"
                    }`}
                  >
                    {s.title}
                  </div>
                  <div
                    className={`vx-mono text-[11px] transition-colors duration-300 ${
                      lit ? "text-blue-300" : "text-neutral-600"
                    }`}
                  >
                    {s.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Borderless Stack Row Illuminating as Pipeline Completes */}
        <div className="pt-5 border-t border-white/[0.08]">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {STACK_LOGOS.map((item, i) => {
              const lit = activeStage === 3 || (activeStage === 2 && i < 3);
              return (
                <div
                  key={item.name}
                  className={`flex flex-col items-center text-center gap-1.5 py-2.5 px-1.5 rounded-xl border transition-all duration-300 ${
                    lit
                      ? "border-white/10 bg-white/[0.03] opacity-100"
                      : "border-transparent bg-transparent opacity-45"
                  }`}
                >
                  <BrandIcon slug={item.slug} alt={item.name} className="w-5 h-5" />
                  <span className="text-[11.5px] font-medium text-neutral-200 leading-none">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main 5-Section Tight Homepage ──────────────────────────────────────── */
export function VertexV2Landing() {
  const { openSalesModal } = useVertexV2Modal();
  const { data } = useVertexCatalog();

  // Tier selector
  const [tierMode, setTierMode] = useState<"free" | "paid">("free");
  const [selectedFreeId, setSelectedFreeId] = useState<number>(5);
  const [selectedPaidId, setSelectedPaidId] = useState<number>(102);

  // Interactive VMGuard policy switch
  const [vmGuardMode, setVmGuardMode] = useState<"terminate" | "alert">(
    "terminate",
  );

  // Interactive Eon CLI model picker
  const [selectedModel, setSelectedModel] = useState<string>("gpt");

  // Hero Panel click-to-zoom lightbox
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);

  const nodes = data.nodes.length > 0 ? data.nodes : FALLBACK_NODES;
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

  return (
    <>
      {/* ── SECTION 1: Hero — Live GPU WebGL Shader + Real Panel Frame ───── */}
      <section className="relative pt-32 md:pt-36 pb-20 md:pb-24 overflow-hidden border-b border-neutral-900">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-80"
        >
          <VertexShaderCanvas preset="hero" className="w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-black/45" />
        </div>

        <div className="vx-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-10 items-center">
            <div className="max-w-[640px]">
              <Link
                href="/vertex/status"
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/12 bg-black/65 backdrop-blur-md text-[12.5px] font-medium text-neutral-200 no-underline hover:border-white/25 transition-colors mb-7"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>
                  {operationalNodes}/{nodes.length} Ryzen 9 bare-metal nodes
                  online
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
              </Link>

              <h1 className="vx-heading-hero vx-h1-hero mb-6">
                Bare-metal Ryzen 9 KVM, free or paid in crypto.
              </h1>

              <p className="text-[16px] md:text-[18px] leading-[1.6] text-neutral-300 max-w-[540px] mb-8">
                Deploy 13 GB to 96 GB DDR4 ECC Proxmox KVM servers across
                Frankfurt, New York, and Singapore. Earn compute via Discord
                BOLTs or settle Dedicated IPv4 in crypto from $14/mo.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-10">
                <LiquidMetalButton preset="chromatic">
                  <a
                    href={VERTEX_LINKS.panel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-3 text-[15px] font-semibold text-white no-underline transition-colors"
                  >
                    Create free server
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </LiquidMetalButton>

                <Link href="/vertex/plans" className="vx-btn-secondary">
                  Compare all 14 plans
                  <ArrowRight className="w-4 h-4 text-neutral-400" />
                </Link>
              </div>

              <div className="pt-6 border-t border-white/10">
                <div className="text-[12px] text-neutral-400 mb-3">
                  Built on production infrastructure &amp; 1-click stacks
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  {(
                    [
                      { slug: "amd", label: "Ryzen 9 5950X" },
                      { slug: "proxmox", label: "Proxmox KVM" },
                      { slug: "cloudflare", label: "Cloudflare Tunnel" },
                      { slug: "pterodactyl", label: "Pterodactyl" },
                      { slug: "docker", label: "Docker" },
                    ] as const
                  ).map((item) => (
                    <div
                      key={item.slug}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-neutral-300"
                    >
                      <BrandIcon
                        slug={item.slug}
                        alt={item.label}
                        className="w-4 h-4"
                      />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Real Panel UI Frame with Click-to-Zoom Lightbox */}
            <SpotlightSurface beam beamColor="blue" className="p-2.5 bg-neutral-950/90">
              <div className="flex items-center justify-between px-3 py-2.5 border-b border-neutral-800/90">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                  <span className="ml-2 vx-mono text-[11.5px] text-neutral-400">
                    dash.vertexnodes.top/deploy
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-medium text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Live Panel UI
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: "/images/guides/pterodactyl/deploy-status-ready.jpg",
                    alt: "Vertex Panel 1-click Pterodactyl Auto-Deploy completion view",
                    title: "Vertex Panel — Live Pterodactyl + Wings Auto-Deploy",
                  })
                }
                className="group relative block w-full bg-black overflow-hidden rounded-b-xl cursor-zoom-in border-0 p-0 text-left"
                aria-label="Zoom Vertex Panel screenshot"
              >
                <img
                  src="/images/guides/pterodactyl/deploy-status-ready.jpg"
                  alt="Vertex Panel 1-click Pterodactyl Auto-Deploy completion view"
                  className="w-full max-h-[420px] object-contain bg-[#05060a] transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/80 border border-neutral-700 text-[11px] font-medium text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                  <Maximize2 className="w-3 h-3" />
                  Expand
                </span>
              </button>

              <div className="grid grid-cols-3 gap-2 pt-2.5 px-1">
                {nodes.slice(0, 3).map((node) => (
                  <div
                    key={node.id}
                    className="rounded-xl border border-neutral-800/90 bg-black/70 px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <div className="inline-flex items-center gap-2 min-w-0">
                      <RegionFlag code={node.location_code ?? "DE"} />
                      <span className="vx-mono text-[12px] text-neutral-200 font-medium truncate">
                        {node.location_code ?? "DE"}
                      </span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  </div>
                ))}
              </div>
            </SpotlightSurface>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: Interactive Compute Tiers + Live Cluster Telemetry ─── */}
      <section className="py-20 md:py-24">
        <div className="vx-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[600px]">
              <span className="vx-section-tag mb-4">
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                Bare-Metal Compute Fleet
              </span>
              <h2 className="vx-heading-gradient vx-h2">
                13 GB to 96 GB DDR4 ECC. Same silicon on every tier.
              </h2>
            </div>

            <FluidPillTabs
              layoutId="home-tier-mode"
              value={tierMode}
              onChange={setTierMode}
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

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 items-stretch">
            <SpotlightSurface
              beam={tierMode === "paid"}
              beamColor="blue"
              className="p-6 md:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {tierMode === "free"
                    ? featuredFree.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedFreeId(plan.id)}
                        className={`px-3.5 py-2 rounded-xl text-[13px] font-medium border transition-colors cursor-pointer ${activeFree.id === plan.id
                            ? "bg-blue-600/20 border-blue-500 text-white"
                            : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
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
                        className={`px-3.5 py-2 rounded-xl text-[13px] font-medium border transition-colors cursor-pointer ${activePaid.id === plan.id
                            ? "bg-blue-600/20 border-blue-500 text-white"
                            : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                          }`}
                      >
                        {plan.name} · {formatRamGb(plan.ram_mb)}
                      </button>
                    ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  <div className="rounded-xl border border-neutral-800 bg-black/70 p-3.5">
                    <div className="text-[11.5px] text-neutral-500 mb-1">
                      DDR4 ECC RAM
                    </div>
                    <div className="vx-mono text-[22px] font-semibold text-white">
                      <NumberFlow
                        value={Math.round(
                          (tierMode === "free"
                            ? activeFree.ram_mb
                            : activePaid.ram_mb) / 1024,
                        )}
                      />
                      <span className="text-[13px] text-neutral-400 ml-1">
                        GB
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-neutral-800 bg-black/70 p-3.5">
                    <div className="text-[11.5px] text-neutral-500 mb-1">
                      Ryzen vCPU
                    </div>
                    <div className="vx-mono text-[22px] font-semibold text-white">
                      <NumberFlow
                        value={
                          tierMode === "free" ? activeFree.cpu : activePaid.cpu
                        }
                      />
                      <span className="text-[13px] text-neutral-400 ml-1">
                        cores
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-neutral-800 bg-black/70 p-3.5">
                    <div className="text-[11.5px] text-neutral-500 mb-1">
                      NVMe Gen4
                    </div>
                    <div className="vx-mono text-[22px] font-semibold text-white">
                      <NumberFlow
                        value={
                          tierMode === "free"
                            ? activeFree.disk_gb
                            : activePaid.disk_gb
                        }
                      />
                      <span className="text-[13px] text-neutral-400 ml-1">
                        GB
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-neutral-800 bg-black/70 p-3.5">
                    <div className="text-[11.5px] text-neutral-500 mb-1">
                      {tierMode === "free" ? "Monthly BOLTs" : "Crypto Price"}
                    </div>
                    <div
                      className={`vx-mono text-[22px] font-semibold ${tierMode === "free" ? "text-amber-300" : "text-emerald-400"}`}
                    >
                      {tierMode === "free" ? (
                        <NumberFlow value={activeFree.bolts} />
                      ) : (
                        <>
                          $<NumberFlow value={activePaid.price_usd} />
                          <span className="text-[12px] text-neutral-400">
                            /mo
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-neutral-800/90 bg-black/60 p-3.5 flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="text-[12.5px] text-neutral-400">
                    {tierMode === "free"
                      ? "Zero-IPv4 NAT + Tunnel · 72h check · Linux images:"
                      : "Dedicated IPv4 · Zero 72h checks · Linux, Windows & custom ISOs:"}
                  </span>
                  <div className="flex items-center gap-2.5">
                    <BrandIcon slug="ubuntu" alt="Ubuntu" className="w-4 h-4" />
                    <BrandIcon slug="debian" alt="Debian" className="w-4 h-4" />
                    <BrandIcon
                      slug="almalinux"
                      alt="AlmaLinux"
                      className="w-4 h-4"
                    />
                    <BrandIcon slug="alpine" alt="Alpine" className="w-4 h-4" />
                    <BrandIcon
                      slug="archlinux"
                      alt="Arch Linux"
                      className="w-4 h-4"
                    />
                    {tierMode === "paid" && (
                      <BrandIcon
                        slug="windows"
                        alt="Windows Server"
                        className="w-4 h-4"
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-neutral-800/80">
                <span className="text-[13px] text-neutral-400">
                  {tierMode === "free"
                    ? `${formatBolts(activeFree.bolts)} BOLTs / 30d · Up to 2 free VMs`
                    : `Unrestricted TCP/UDP ports · Crypto settlement`}
                </span>
                {tierMode === "free" ? (
                  <Link
                    href="/vertex/plans"
                    className="vx-btn-primary vx-btn-primary-sm"
                  >
                    Explore all 14 tiers
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => openSalesModal("paid")}
                    className="vx-btn-primary vx-btn-primary-sm"
                  >
                    Order ${activePaid.price_usd}/mo in crypto
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </SpotlightSurface>

            <SpotlightSurface className="p-6 md:p-7 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-neutral-800">
                <div className="flex items-center gap-2.5">
                  <BrandIcon slug="amd" alt="AMD" className="w-5 h-5" />
                  <div>
                    <div className="text-[14px] font-semibold text-white leading-tight">
                      Live Cluster Telemetry
                    </div>
                    <div className="text-[12px] text-neutral-400">
                      {HARDWARE_SPECS.cpuModel} · {HARDWARE_SPECS.hypervisor}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11.5px] font-medium text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {operationalNodes}/{nodes.length} Online
                </span>
              </div>

              <div className="space-y-3.5">
                {nodes.map((node) => {
                  const ramPct = Math.round(node.memory_utilization_pct ?? 62);
                  const diskPct = Math.round(node.disk_utilization_pct ?? 51);
                  const inStock = node.in_stock;
                  return (
                    <div
                      key={node.id}
                      className="rounded-xl border border-neutral-800/90 bg-black/70 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <RegionFlag code={node.location_code ?? "DE"} />
                          <span className="text-[14px] font-semibold text-white truncate">
                            {node.name}
                          </span>
                          <span className="text-[12px] text-neutral-500 hidden sm:inline">
                            {node.location_name ?? ""}
                          </span>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11.5px] font-medium px-2 py-0.5 rounded-md border ${inStock
                              ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-300"
                              : "bg-amber-500/10 border-amber-500/25 text-amber-300"
                            }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${inStock ? "bg-emerald-400" : "bg-amber-400"}`}
                          />
                          {inStock ? "In Stock" : "Waitlist"}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <div className="flex items-center justify-between text-[11.5px] mb-1.5">
                            <span className="text-neutral-400 inline-flex items-center gap-1">
                              <Server className="w-3 h-3" /> DDR4 ECC
                            </span>
                            <span className="vx-mono text-neutral-200">
                              {ramPct}%
                            </span>
                          </div>
                          <SegmentedMeter
                            percent={ramPct}
                            tone="blue"
                            segments={18}
                          />
                        </div>
                        <div>
                          <div className="flex items-center justify-between text-[11.5px] mb-1.5">
                            <span className="text-neutral-400 inline-flex items-center gap-1">
                              <HardDrive className="w-3 h-3" /> NVMe Gen4
                            </span>
                            <span className="vx-mono text-neutral-200">
                              {diskPct}%
                            </span>
                          </div>
                          <SegmentedMeter
                            percent={diskPct}
                            tone="emerald"
                            segments={18}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 mt-4 border-t border-neutral-800/80 flex items-center justify-between text-[12.5px]">
                <span className="text-neutral-400">
                  Real-time Proxmox VE capacity feed
                </span>
                <Link
                  href="/vertex/status"
                  className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 font-medium no-underline"
                >
                  Full status page <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </SpotlightSurface>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: Scroll-Driven Solid 4-Step Onboarding Timeline ─────── */}
      <section className="py-20 md:py-24 vx-divider">
        <div className="vx-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-[600px]">
              <span className="vx-section-tag mb-4">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Zero-Friction Onboarding
              </span>
              <h2 className="vx-heading-gradient vx-h2">
                From Discord join to bare-metal KVM in minutes.
              </h2>
            </div>
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="vx-btn-secondary self-start md:self-auto"
            >
              Open Vertex Panel
              <ArrowUpRight className="w-4 h-4 text-neutral-400" />
            </a>
          </div>

          <ScrollOnboardingTimeline />
        </div>
      </section>

      {/* ── SECTION 4: Pure Runpod Architectural Open-Canvas Feature Splits ─ */}
      <section className="pt-20 md:pt-24 pb-8 vx-divider">
        <div className="vx-container">
          <div className="text-center max-w-[680px] mx-auto mb-8">
            <span className="vx-section-tag mb-4">
              <Server className="w-3.5 h-3.5 text-blue-400" />
              Hypervisor Automation
            </span>
            <h2 className="vx-heading-gradient vx-h2 mb-4">
              Production KVM without the hyperscaler bill.
            </h2>
            <p className="text-[15.5px] text-neutral-400 leading-relaxed">
              Every Vertex server pairs bare-metal Ryzen 9 5950X compute with
              QEMU Guest Agent automation, VMGuard nested defense, and Eon AI
              tooling.
            </p>
          </div>

          {/* Open Architectural Split Grid (Zero Outer Card Wrappers) */}
          <div className="border-t border-white/[0.08]">
            {/* Row 1: 1-Click Pterodactyl with Scroll-Driven Solid Pipeline */}
            <div className="vx-split-row">
              <PterodactylScrollPipeline />

              <div className="max-w-[460px]">
                <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-blue-400 mb-3">
                  <BrandIcon
                    slug="pterodactyl"
                    alt="Pterodactyl"
                    className="w-4 h-4"
                  />
                  1-Click Game Panel Stack
                </span>
                <h3 className="text-[28px] md:text-[34px] font-semibold text-white tracking-[-0.025em] leading-[1.14] mb-4">
                  1-Click Pterodactyl over Cloudflare Tunnel
                </h3>
                <p className="text-[15.5px] text-neutral-400 leading-relaxed mb-7">
                  Paste your Cloudflare Zero Trust tunnel token during VM
                  creation. QEMU Guest Agent installs Nginx, MariaDB, Redis, PHP
                  8.3, Docker, Panel, Wings, and cloudflared automatically—no
                  public IPv4 required.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/vertex/guides#pterodactyl"
                    className="vx-btn-secondary"
                  >
                    Read Pterodactyl guide
                    <ArrowRight className="w-4 h-4 text-neutral-400" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Row 2: Incus + VMGuard — Runpod-Style Floating Telemetry Waveform */}
            <div className="vx-split-row">
              <div className="max-w-[460px] order-2 lg:order-1">
                <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-emerald-400 mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  Nested Container Host
                </span>
                <h3 className="text-[28px] md:text-[34px] font-semibold text-white tracking-[-0.025em] leading-[1.14] mb-4">
                  Incus Containers + VMGuard Defense
                </h3>
                <p className="text-[15.5px] text-neutral-400 leading-relaxed mb-7">
                  Turn 32 GB to 96 GB KVM servers into nested Discord-managed
                  container hosts. VMGuard monitors Stratum ports and sustained
                  CPU anomalies to isolate confirmed crypto-miners
                  automatically.
                </p>
                <Link href="/vertex/apps#incus-bot" className="vx-btn-secondary">
                  Explore Incus &amp; VMGuard
                  <ArrowRight className="w-4 h-4 text-neutral-400" />
                </Link>
              </div>

              {/* Open-Canvas Floating Telemetry Wave + Interactive Policy Pills */}
              <div className="order-1 lg:order-2 relative py-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-full opacity-75"
                  style={{
                    background:
                      "radial-gradient(ellipse at 55% 48%, rgba(16,185,129,0.14) 0%, rgba(37,99,235,0.09) 48%, transparent 72%)",
                  }}
                />
                <div className="relative z-10 space-y-5">
                  {/* Floating Waveform SVG (Echoing Runpod's clean open-canvas chart) */}
                  <div className="relative">
                    <div className="flex items-center justify-between text-[12px] mb-2">
                      <span className="inline-flex items-center gap-2 text-neutral-300 font-medium">
                        <Activity className="w-3.5 h-3.5 text-emerald-400" />
                        VMGuard Stratum Heuristic Stream
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-neutral-400">
                        <BrandIcon
                          slug="discord"
                          alt="Discord"
                          className="w-3.5 h-3.5"
                        />
                        Webhook live
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 480 140"
                      className="w-full h-[140px] overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id="vx-wave-fill"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor={
                              vmGuardMode === "terminate"
                                ? "#10b981"
                                : "#f59e0b"
                            }
                            stopOpacity="0.22"
                          />
                          <stop
                            offset="100%"
                            stopColor="#000000"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                      {/* Subtle gridlines */}
                      <line
                        x1="0"
                        y1="30"
                        x2="480"
                        y2="30"
                        stroke="rgba(255,255,255,0.05)"
                      />
                      <line
                        x1="0"
                        y1="75"
                        x2="480"
                        y2="75"
                        stroke="rgba(255,255,255,0.05)"
                      />
                      <line
                        x1="0"
                        y1="120"
                        x2="480"
                        y2="120"
                        stroke="rgba(255,255,255,0.06)"
                      />
                      {/* Fill + Primary Signal Curve */}
                      <path
                        d={
                          vmGuardMode === "terminate"
                            ? "M0,108 L40,98 L85,104 L130,88 L175,94 L220,34 L255,22 L290,96 L340,106 L400,104 L480,108 L480,136 L0,136 Z"
                            : "M0,104 L45,96 L90,90 L140,76 L195,58 L245,44 L305,40 L365,36 L425,38 L480,34 L480,136 L0,136 Z"
                        }
                        fill="url(#vx-wave-fill)"
                      />
                      <path
                        d={
                          vmGuardMode === "terminate"
                            ? "M0,108 L40,98 L85,104 L130,88 L175,94 L220,34 L255,22 L290,96 L340,106 L400,104 L480,108"
                            : "M0,104 L45,96 L90,90 L140,76 L195,58 L245,44 L305,40 L365,36 L425,38 L480,34"
                        }
                        fill="none"
                        stroke={
                          vmGuardMode === "terminate" ? "#34d399" : "#fbbf24"
                        }
                        strokeWidth="2"
                      />
                      <circle
                        cx={vmGuardMode === "terminate" ? 255 : 305}
                        cy={vmGuardMode === "terminate" ? 22 : 40}
                        r="4.5"
                        fill={
                          vmGuardMode === "terminate" ? "#34d399" : "#fbbf24"
                        }
                      />
                    </svg>

                    {/* Floating Glass Callout Chip (Runpod style) */}
                    <div className="absolute top-9 right-2 rounded-xl border border-white/10 bg-black/75 backdrop-blur-md px-3 py-2 text-[11.5px]">
                      <div className="vx-mono text-white font-medium">
                        {vmGuardMode === "terminate"
                          ? "XMRig isolated · 180ms"
                          : "Stratum spike flagged"}
                      </div>
                      <div className="text-neutral-400">
                        {vmGuardMode === "terminate"
                          ? "99.4% confidence · container stopped"
                          : "Webhook dispatched · audit mode"}
                      </div>
                    </div>
                  </div>

                  {/* Clean Policy Mode Toggle Pills */}
                  <div className="flex flex-wrap gap-2.5 pt-2 border-t border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => setVmGuardMode("terminate")}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border vx-mono text-[12px] transition-colors cursor-pointer ${
                        vmGuardMode === "terminate"
                          ? "bg-emerald-500/15 border-emerald-400/50 text-emerald-200"
                          : "bg-transparent border-neutral-800 text-neutral-400 hover:text-white"
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      TERMINATE_CONFIRMED
                    </button>
                    <button
                      type="button"
                      onClick={() => setVmGuardMode("alert")}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border vx-mono text-[12px] transition-colors cursor-pointer ${
                        vmGuardMode === "alert"
                          ? "bg-amber-500/15 border-amber-400/50 text-amber-200"
                          : "bg-transparent border-neutral-800 text-neutral-400 hover:text-white"
                      }`}
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      ALERT_ONLY
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 3: Eon 24/7 AI Support & CLI — Open-Canvas Provider Strip */}
            <div className="vx-split-row">
              <div className="relative py-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-full opacity-70"
                  style={{
                    background:
                      "radial-gradient(ellipse at 45% 50%, rgba(37,99,235,0.16) 0%, transparent 70%)",
                  }}
                />
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="inline-flex items-center gap-2 text-neutral-300 font-medium">
                      <Bot className="w-4 h-4 text-blue-400" />
                      Eon CLI · dash.vertexnodes.top/device
                    </span>
                    <span className="vx-mono text-[11.5px] text-blue-300">
                      10 Free · +2 Pro
                    </span>
                  </div>

                  {/* Borderless Minimal Provider Selector */}
                  <div className="flex flex-wrap gap-2">
                    {EON_MODELS.map((m) => {
                      const active = selectedModel === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setSelectedModel(m.id)}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[12.5px] font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-white/[0.08] border-blue-400/60 text-white"
                              : "bg-transparent border-white/10 text-neutral-400 hover:text-white hover:border-white/20"
                            }`}
                        >
                          <BrandIcon
                            slug={m.slug}
                            alt={m.provider}
                            className="w-4 h-4"
                          />
                          <span>{m.provider}</span>
                          <span
                            className={`vx-mono text-[10px] ${
                              m.tier === "Pro"
                                ? "text-blue-300"
                                : "text-emerald-400"
                            }`}
                          >
                            {m.tier}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Minimal Floating CLI Output Line */}
                  <div className="pt-4 border-t border-white/[0.08] space-y-1.5">
                    <div className="flex items-center justify-between text-[11.5px] text-neutral-500">
                      <span className="inline-flex items-center gap-1.5">
                        <BrandIcon
                          slug="bash"
                          alt="Bash"
                          className="w-3.5 h-3.5"
                        />
                        {activeEonModel.name}
                      </span>
                      <span className="vx-mono">
                        {activeEonModel.tier === "Pro"
                          ? "Unlocked with Paid IPv4"
                          : "Included Free"}
                      </span>
                    </div>
                    <div className="vx-mono text-[13px] text-blue-300 truncate">
                      $ {activeEonModel.cmd}
                    </div>
                  </div>
                </div>
              </div>

              <div className="max-w-[460px]">
                <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-blue-400 mb-3">
                  <Bot className="w-4 h-4" />
                  Developer AI Tooling
                </span>
                <h3 className="text-[28px] md:text-[34px] font-semibold text-white tracking-[-0.025em] leading-[1.14] mb-4">
                  Eon 24/7 AI support &amp; CLI
                </h3>
                <p className="text-[15.5px] text-neutral-400 leading-relaxed mb-7">
                  Get instant infrastructure troubleshooting in Discord plus
                  OAuth <code className="vx-mono text-neutral-200">/device</code>{" "}
                  CLI access to 10 free LLM models, with +2 Pro models unlocked
                  automatically on active Paid Dedicated IPv4 plans.
                </p>
                <Link href="/vertex/apps#eon-ai" className="vx-btn-secondary">
                  Explore Eon ecosystem
                  <ArrowRight className="w-4 h-4 text-neutral-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: Start Your Own Hosting Brand for $0 (WebGL Shader) ── */}
      <section className="py-20 md:py-24 vx-divider">
        <div className="vx-container">
          <CommissionWebGLBanner variant="brand" />
        </div>
      </section>

      {/* Click-to-Zoom Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-2xl border border-neutral-800 bg-neutral-950 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-800">
              <span className="text-[14px] font-medium text-white">
                {lightbox.title}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="w-8 h-8 rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-black flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[78vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
