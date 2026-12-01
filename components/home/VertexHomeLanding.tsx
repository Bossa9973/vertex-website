/* eslint-disable @next/next/no-img-element */
"use client";

import {
  CheckCircleIcon,
  ChevronDownIcon,
  CircleStackIcon,
  CpuChipIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import { ArrowRight, Check, Copy } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn } from "@/lib/utils";
import {
  FAQ_ITEMS,
  HARDWARE_SPECS,
  SITE_NAV_LINKS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
import { VertexLogo } from "@/components/vertex-logo";
import { VertexHomeNav } from "./VertexHomeNav";
import { VertexPricingSection } from "./VertexPricingSection";
import { VertexScrollConsole } from "./VertexScrollConsole";
import "./vertex-home.css";

const BENTO_TABS = [
  { label: "KVM VPS", href: "#pricing", active: true },
  { label: "Free BOLTs", href: "/plans?mode=free" },
  { label: "Dedicated IPv4", href: "/plans?mode=paid" },
  { label: "Pterodactyl", href: "/apps#pterodactyl" },
  { label: "Incus Bot", href: "/apps#incus-bot" },
  { label: "Resellers", href: "/resellers" },
  { label: "Status", href: "/status" },
] as const;

const TECH_MARQUEE = [
  "AMD RYZEN",
  "PROXMOX VE",
  "CLOUDFLARE",
  "UBUNTU LTS",
  "DOCKER",
  "PTERODACTYL",
] as const;

const TRUST_TILES = [
  { value: "Ryzen 9", label: "5950X Bare-Metal" },
  { value: "96 GB", label: "Max Free DDR4 ECC" },
  { value: "3 Regions", label: "DE · US · SG" },
  { value: "< 60s", label: "Instant KVM Deploy" },
  { value: "24/7", label: "Discord & Eon AI" },
] as const;

const HOME_FAQ_IDS = [
  "what-is-vertex",
  "activity-72h",
  "zero-ipv4-ssh",
  "ptero-tunnel",
  "paid-differences",
  "reseller-models",
] as const;

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const duration = 900;
        const start = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - k, 3);
          setValue(Math.round(target * eased));
          if (k < 1) rafId = window.requestAnimationFrame(tick);
        };
        setValue(0);
        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString("en-US")}
      <span className="ml-1 text-3xl font-semibold text-[#4a4a4a] sm:text-4xl">
        {suffix}
      </span>
    </span>
  );
}

export function VertexHomeLanding() {
  const { data } = useVertexCatalog();
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [copiedSsh, setCopiedSsh] = useState(false);

  const homeFaqs = HOME_FAQ_IDS.map((id) => FAQ_ITEMS.find((f) => f.id === id)).filter(
    (f): f is (typeof FAQ_ITEMS)[number] => Boolean(f),
  );

  const onlineNodes = data.nodes.filter((n) => n.status === "operational").length;
  const totalNodes = data.nodes.length;
  const sshCommand = `ssh ${VERTEX_LINKS.sshHost}`;

  const handleCopySsh = async () => {
    try {
      await navigator.clipboard.writeText(sshCommand);
      setCopiedSsh(true);
      window.setTimeout(() => setCopiedSsh(false), 2400);
    } catch {
      setCopiedSsh(false);
    }
  };

  return (
    <div className="vh-root">
      <VertexHomeNav />

      <main id="main">
        {/* ── TOP DARK CANVAS (HidenCloud Frosted Glow Recolored to Clean Cobalt Blue) ── */}
        <div className="vh-top-canvas">
          {/* ── 1. Hero — 1:1 HidenCloud Notched SVG Bento Cutout ── */}
          <section
            data-hd-tone="dark"
            className="pt-24 pb-6 sm:pt-28 sm:pb-10"
            aria-labelledby="hero-heading"
          >
            <div className="container-page">
              {/* Desktop Bento Cutout */}
              <div className="hidden lg:block">
                <div className="vh-bento-wrapper">
                  <div
                    className="vh-shape-background vh-shape-bg1"
                    style={{ transform: "translateY(-17px) scaleY(1.3)" }}
                  />
                  <div
                    className="vh-shape-stroke"
                    style={{ zIndex: 1, transform: "translateY(-17px) scaleY(1.3)" }}
                  >
                    <svg viewBox="0 0 1262.91 683.5" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="m748.47,429.49h409c24.76,0,44.84,16.67,44.84,37.23v137.12c0,20.56-20.07,37.23-44.84,37.23h-409c-24.76,0-44.84-16.67-44.84-37.23v-137.12c0-20.56,20.07-37.23,44.84-37.23Z"
                        fill="none"
                        stroke="var(--vh-border)"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>

                  <div className="vh-shape-background vh-shape-bg2 vh-shape-blur" />
                  <div className="vh-shape-stroke" style={{ zIndex: 3 }}>
                    <svg viewBox="0 0 1262.91 683.5" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M115.8,579.5H45.3c-24.8,0-44.8-18.8-44.8-42c0,0,0-495,0-495c0-23.2,20.1-42,44.8-42h305.3c16.4,0,31.5,8.4,39.4,21.9l19.4,33.3c7.9,13.5,23,21.9,39.4,21.9h769c24.8,0,44.8,18.8,44.8,42v330.5c0,23.2-20.1,42-44.8,42H686.1c-24.8,0-44.8,18.8-44.8,42v3.3c0,23.2-20.1,42-44.8,42H466.9H115.8z"
                        fill="none"
                        stroke="var(--vh-border)"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>

                  <div className="vh-shape-content">
                    {/* Top Notched Service Tabs */}
                    <div className="absolute top-[1.5%] left-[34%] right-[1.5%] z-20 flex items-center">
                      <ul className="flex flex-wrap gap-2 text-[13px]" role="menubar">
                        {BENTO_TABS.map((tab) => {
                          const active = "active" in tab && tab.active;
                          return (
                            <li key={tab.label}>
                              <Link
                                href={tab.href}
                                className={cn("vh-bento-tab", active && "active")}
                              >
                                {tab.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {/* Left Hero Copy */}
                    <div className="absolute top-[6%] left-[5.5%] z-10 flex w-[46%] flex-col">
                      <p className="mb-7 text-sm font-semibold uppercase tracking-[0.14em] text-white/70">
                        {HARDWARE_SPECS.cpuModel}
                      </p>
                      <h1
                        id="hero-heading"
                        className="text-[48px] leading-[1.14] font-bold tracking-tight text-white"
                      >
                        Powerful <br />
                        <span className="vh-text-accent">KVM VPS</span> hosting <br />
                        For all.
                      </h1>
                      <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/60">
                        Deploy 13 GB to 96 GB DDR4 ECC bare-metal servers in seconds. Free via Discord BOLTs or dedicated public IPv4 from $14/mo.
                      </p>
                      <div className="mt-7">
                        <a
                          href={VERTEX_LINKS.panelRegister}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="vh-btn-primary px-7 py-3.5 text-sm"
                        >
                          Deploy Free VPS
                        </a>
                      </div>
                    </div>

                    {/* Right Hero 3D Expressive Vertex Mascot & Holographic Terminal Cluster */}
                    <div className="pointer-events-none absolute top-[6%] right-[2.5%] z-10 flex h-[64%] w-[47%] items-center justify-center">
                      <img
                        src="/images/hero-vertex-mascot.png"
                        alt="Vertex Nodes 3D cyber-architect mascot with floating terminal and server cube"
                        className="vh-float max-h-full w-auto object-contain drop-shadow-[0_28px_56px_rgba(37,99,235,0.32)]"
                      />
                    </div>

                    {/* Bottom-Right Cutout Mini Card */}
                    <div className="absolute left-[56.5%] top-[69.5%] z-20 flex h-[24%] w-[36%] items-center justify-between px-6">
                      <div>
                        <h2 className="text-[20px] font-bold leading-snug text-white">
                          Accelerate your <br />
                          server deployment.
                        </h2>
                        <p className="mt-2 text-xs text-white/55">
                          {onlineNodes}/{totalNodes} Proxmox nodes online · DE · US · SG
                        </p>
                      </div>
                      <a
                        href="#pricing"
                        aria-label="Scroll to pricing"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blue-200/25 bg-[#0b0d16] text-white transition-transform hover:scale-105"
                      >
                        <ArrowRight size={17} weight="bold" />
                      </a>
                    </div>

                    {/* Bottom-Left Real Vertex Tech Stack Marquee */}
                    <div className="absolute bottom-[2.5%] left-[3%] w-[48%] overflow-hidden py-3">
                      <div className="vh-brands-track">
                        {[...TECH_MARQUEE, ...TECH_MARQUEE].map((name, i) => (
                          <span
                            key={`${name}-${i}`}
                            className="text-sm font-bold tracking-[0.18em] text-white/35 select-none whitespace-nowrap"
                          >
                            {name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Bento Card (<1024px) */}
              <div className="lg:hidden">
                <div className="mb-3 flex gap-2 overflow-x-auto pb-2">
                  {BENTO_TABS.slice(0, 5).map((tab) => (
                    <Link
                      key={tab.label}
                      href={tab.href}
                      className={cn("vh-bento-tab text-xs", "active" in tab && tab.active && "active")}
                    >
                      {tab.label}
                    </Link>
                  ))}
                </div>
                <div className="vh-glass vh-rounded p-6 text-center">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-white/65">
                    {HARDWARE_SPECS.cpuModel}
                  </p>
                  <h1 className="text-3xl font-bold leading-tight text-white">
                    Powerful <span className="vh-text-accent">KVM VPS</span> hosting For all.
                  </h1>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    Deploy 13 GB to 96 GB DDR4 ECC bare-metal servers in seconds. Free via Discord BOLTs or dedicated IPv4 from $14/mo.
                  </p>
                  <img
                    src="/images/hero-vertex-mascot.png"
                    alt="Vertex Nodes 3D cyber-architect mascot with floating terminal and server cube"
                    className="vh-float mx-auto my-5 max-h-56 w-auto object-contain drop-shadow-[0_20px_40px_rgba(37,99,235,0.3)]"
                  />
                  <a
                    href={VERTEX_LINKS.panelRegister}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vh-btn-primary w-full py-3.5 text-sm"
                  >
                    Deploy Free VPS
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ── 2. Minimal 5-Tile Stat Strip (HidenCloud Sec 2 Layout) ── */}
          <section data-hd-tone="dark" className="pt-2 pb-4" aria-label="Key highlights">
            <div className="container-page">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
                {TRUST_TILES.map((tile) => (
                  <div
                    key={tile.label}
                    className="vh-glass vh-rounded px-4 py-5 text-center transition-colors hover:border-blue-400/40"
                  >
                    <span className="block text-xl font-bold text-white">
                      {tile.value}
                    </span>
                    <span className="mt-1 block text-xs text-white/55">
                      {tile.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── 3. Pricing (HidenCloud 3-Card Connected Glass + 2-Col Free vs Paid) ── */}
          <VertexPricingSection />

          {/* ── 4. Clean 2-Column Panel Console (Weirdhost Simplicity, Zero Scroll-Lock) ── */}
          <VertexScrollConsole />

          {/* ── 5. Crisp Normal-Height "Zero setup. Full root." Transition Banner ── */}
          <section
            data-hd-tone="dark"
            className="py-24 sm:py-32 text-center"
            aria-label="Zero setup. Full root."
          >
            <div className="container-page">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                AMD Ryzen 9 5950X · Proxmox VE KVM · NVMe Gen4
              </p>
              <h2 className="mt-4 text-[44px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white sm:text-[68px] lg:text-[84px]">
                Zero setup.
                <br />
                <span className="vh-text-accent">Full root.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-base text-white/60">
                Real kernel isolation, QEMU Guest Agent 1-click apps, and up to 96 GB DDR4 ECC RAM — online in under a minute.
              </p>
            </div>
          </section>
        </div>

        {/* ── 6. Smooth Dark → Light Fade + Weirdhost "Why is it free?" Editorial Band ── */}
        <div className="vh-fade vh-fade--to-light" aria-hidden="true" />

        <section
          data-hd-tone="light"
          className="on-light py-16 sm:py-24"
          aria-labelledby="why-free-heading"
        >
          <div className="container-page">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left: Weirdhost-Style Floating 3D Hardware Art overlapping Dark Editorial Quote Card */}
              <div className="flex flex-col items-center">
                <img
                  src="/images/hero-vps-blades.png"
                  alt="Bare-metal AMD Ryzen 9 5950X server cluster"
                  className="relative z-10 w-[340px] max-w-[85%] h-auto object-contain drop-shadow-[0_24px_36px_rgba(0,0,0,0.22)]"
                />
                <div className="-mt-7 w-full max-w-lg rounded-2xl bg-[#141414] px-7 pb-6 pt-10 text-white shadow-xl">
                  <p className="text-sm leading-relaxed text-zinc-200 sm:text-base">
                    &ldquo;Every free server uses a quick 72-hour renewal check and 30-day BOLTs cycle so idle VMs automatically return DDR4 RAM to active builders.&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Vertex Nodes · Bare-Metal Community Model
                  </p>
                </div>
              </div>

              {/* Right: Plain-English Human Explanation */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  Honest Free Model
                </p>
                <h2
                  id="why-free-heading"
                  className="mt-3 text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
                >
                  Why is bare-metal Ryzen 9 hosting free?
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#4a4a4a]">
                  No trial credit cards and no hidden catch. Vertex funds bare-metal Ryzen 9 5950X nodes through community growth via Discord <strong className="text-[#141414]">BOLTs</strong> (invites, server boosts, and chat quests), quick 72-hour sponsored renewal links, and our paid Dedicated IPv4 &amp; reseller plans.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#4a4a4a]">
                  Because free tiers use Zero-IPv4 tunneling (Cloudflare Tunnels, <code className="rounded bg-black/[0.07] px-1.5 py-0.5 font-mono text-xs text-[#141414]">ssh.vertexnodes.top</code>, and browser noVNC), we skip costly IPv4 lease fees and give you massive DDR4 ECC RAM instead.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={VERTEX_LINKS.panelEarn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vh-btn-primary px-6 py-3 text-sm"
                  >
                    Start Earning BOLTs →
                  </a>
                  <Link
                    href="/plans"
                    className="inline-flex items-center rounded-[15px] border border-[#141414]/25 px-5 py-3 text-sm font-bold text-[#141414] transition hover:bg-[#141414] hover:text-white"
                  >
                    BOLTs Calculator
                  </Link>
                </div>
              </div>
            </div>

            {/* 2-Stat Verified Strip */}
            <div className="mt-16 grid grid-cols-1 gap-8 border-t border-black/12 pt-10 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#4a4a4a]">
                  Max Free DDR4 ECC RAM
                </p>
                <p className="mt-2 text-4xl font-extrabold tracking-tight text-[#141414] sm:text-5xl tabular-nums">
                  96 GB <span className="text-xl font-semibold text-[#4a4a4a]">across 10 Free Tiers</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#4a4a4a]">
                  Global Bare-Metal Locations
                </p>
                <p className="mt-2 text-4xl font-extrabold tracking-tight text-[#141414] sm:text-5xl tabular-nums">
                  3 Regions <span className="text-xl font-semibold text-[#4a4a4a]">DE · US · SG</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. 3 Simple Advantage Cards + Giant Animated Spec Counters (Weirdhost Rhythm) ── */}
        <section
          data-hd-tone="light"
          className="on-light-alt py-16 sm:py-24"
          aria-labelledby="specs-heading"
        >
          <div className="container-page">
            <h2
              id="specs-heading"
              className="mx-auto max-w-2xl text-center text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl"
            >
              Real hardware, plain and simple.
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  icon: CpuChipIcon,
                  title: "Full Root KVM Isolation",
                  body: "Dedicated Linux kernel on Proxmox VE KVM — run Docker, WireGuard, or nested Incus containers freely.",
                },
                {
                  icon: CircleStackIcon,
                  title: "1-Click Zero-IPv4 Apps",
                  body: "Deploy Pterodactyl Panel + Wings over Cloudflare Zero Trust or Incus Bot + VMGuard in one click.",
                },
                {
                  icon: ShieldCheckIcon,
                  title: "Crypto Reseller Network",
                  body: "Launch a white-label VPS storefront for $0 upfront, up to 30% markup, and 10% referral commissions.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-black/10 bg-[#f7f7f7] p-7"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#141414] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#141414]">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a4a4a]">{card.body}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 rounded-2xl border border-black/10 bg-[#f7f7f7] p-8 sm:grid-cols-3 sm:p-10">
              <div className="text-center sm:text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4a4a4a]">
                  DDR4 ECC Memory
                </p>
                <div className="mt-2 text-5xl font-extrabold tracking-tight text-[#141414] sm:text-6xl">
                  <AnimatedCounter target={96} suffix="GB" />
                </div>
              </div>
              <div className="text-center sm:border-l sm:border-black/10 sm:pl-8 sm:text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4a4a4a]">
                  NVMe Gen4 Storage
                </p>
                <div className="mt-2 text-5xl font-extrabold tracking-tight text-[#141414] sm:text-6xl">
                  <AnimatedCounter target={800} suffix="GB" />
                </div>
              </div>
              <div className="text-center sm:border-l sm:border-black/10 sm:pl-8 sm:text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4a4a4a]">
                  AMD Ryzen 9 5950X
                </p>
                <div className="mt-2 text-5xl font-extrabold tracking-tight text-[#141414] sm:text-6xl">
                  <AnimatedCounter target={16} suffix="vCPU" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 8. Clean Free vs. Paid Network Diagram ── */}
        <section
          data-hd-tone="light"
          className="on-light-alt pb-16 pt-2 sm:pb-24"
          aria-labelledby="architecture-heading"
        >
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="architecture-heading"
                className="text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl"
              >
                How networking works
              </h2>
              <p className="mt-3 text-base text-[#4a4a4a]">
                Free tiers route cleanly over encrypted outbound tunnels. Paid tiers get a direct public IPv4 with every port open.
              </p>
            </div>

            <div className="mt-10 rounded-2xl border border-black/10 bg-[#f7f7f7] p-4 sm:p-8">
              <svg
                viewBox="0 0 1040 310"
                role="img"
                aria-label="Free Zero-IPv4 Tunnel vs Paid Dedicated Public IPv4 architecture"
                className="h-auto w-full"
              >
                <rect x="16" y="16" width="1008" height="128" rx="18" fill="#141414" />
                <text x="40" y="45" fill="#93c5fd" fontSize="12" fontWeight="700" fontFamily="monospace">
                  FREE TIER (BOLTs) · ZERO-IPv4 TUNNELING
                </text>
                <rect x="40" y="62" width="220" height="62" rx="12" fill="#0b0d14" stroke="rgba(255,255,255,0.14)" />
                <text x="58" y="88" fill="#ffffff" fontSize="14" fontWeight="700">Browser / SSH Client</text>
                <text x="58" y="109" fill="#9ca3af" fontSize="11.5" fontFamily="monospace">HTTPS · Terminal · noVNC</text>
                <line x1="260" y1="93" x2="332" y2="93" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="6 4" />
                <polygon points="332,87 344,93 332,99" fill="#3b82f6" />
                <rect x="346" y="62" width="316" height="62" rx="12" fill="#172554" stroke="#3b82f6" strokeWidth="1.5" />
                <text x="366" y="88" fill="#ffffff" fontSize="14" fontWeight="700">Cloudflare Tunnel &amp; sish Relay</text>
                <text x="366" y="109" fill="#bfdbfe" fontSize="11.5" fontFamily="monospace">ssh.vertexnodes.top · tmate · sshx</text>
                <line x1="662" y1="93" x2="734" y2="93" stroke="#3b82f6" strokeWidth="2.5" />
                <polygon points="734,87 746,93 734,99" fill="#3b82f6" />
                <rect x="748" y="62" width="252" height="62" rx="12" fill="#0b0d14" stroke="rgba(255,255,255,0.2)" />
                <text x="766" y="88" fill="#ffffff" fontSize="14" fontWeight="700">Proxmox KVM + VMGuard</text>
                <text x="766" y="109" fill="#9ca3af" fontSize="11.5" fontFamily="monospace">Ryzen 9 5950X · 13–96 GB ECC</text>

                <rect x="16" y="166" width="1008" height="128" rx="18" fill="#ffffff" stroke="rgba(20,20,20,0.14)" />
                <text x="40" y="195" fill="#2563eb" fontSize="12" fontWeight="700" fontFamily="monospace">
                  PAID TIER (CRYPTO) · DEDICATED PUBLIC IPv4
                </text>
                <rect x="40" y="212" width="220" height="62" rx="12" fill="#f7f7f7" stroke="rgba(20,20,20,0.15)" />
                <text x="58" y="238" fill="#141414" fontSize="14" fontWeight="700">Global Users / Players</text>
                <text x="58" y="259" fill="#4a4a4a" fontSize="11.5" fontFamily="monospace">Direct TCP / UDP Ports</text>
                <line x1="260" y1="243" x2="332" y2="243" stroke="#2563eb" strokeWidth="2.5" />
                <polygon points="332,237 344,243 332,249" fill="#2563eb" />
                <rect x="346" y="212" width="316" height="62" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" />
                <text x="366" y="238" fill="#141414" fontSize="14" fontWeight="700">Dedicated Public IPv4</text>
                <text x="366" y="259" fill="#1d4ed8" fontSize="11.5" fontFamily="monospace">No NAT · Zero 72h Checks · Direct SSH</text>
                <line x1="662" y1="243" x2="734" y2="243" stroke="#2563eb" strokeWidth="2.5" />
                <polygon points="734,237 746,243 734,249" fill="#2563eb" />
                <rect x="748" y="212" width="252" height="62" rx="12" fill="#141414" />
                <text x="766" y="238" fill="#ffffff" fontSize="14" fontWeight="700">Priority Ryzen 9 KVM VM</text>
                <text x="766" y="259" fill="#bfdbfe" fontSize="11.5" fontFamily="monospace">Linux + Windows ISOs · $14–$74/mo</text>
              </svg>
            </div>
          </div>
        </section>

        {/* ── 9. Smooth Light → Dark Fade + Compact 2-Col FAQ Accordion ── */}
        <div className="vh-fade vh-fade--to-dark" aria-hidden="true" />

        <section
          id="faq"
          data-hd-tone="dark"
          className="bg-[#07080d] py-16 sm:py-24"
          aria-labelledby="faq-heading"
        >
          <div className="container-page">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2
                  id="faq-heading"
                  className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
                >
                  Frequently Asked Questions
                </h2>
                <p className="mt-2 text-sm text-white/55">
                  Clear answers before you spin up your server.
                </p>
              </div>
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300"
              >
                <span>View all FAQs</span>
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
              {homeFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="vh-glass vh-rounded overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-[15px] font-semibold text-white"
                    >
                      <span>{faq.question}</span>
                      <ChevronDownIcon
                        className={cn(
                          "h-4 w-4 shrink-0 text-white/60 transition-transform duration-200",
                          isOpen && "rotate-180 text-blue-400",
                        )}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/10 px-6 pb-5 pt-4 text-sm leading-relaxed text-white/65">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 10. Weirdhost-Simple Closing CTA ── */}
        <section
          data-hd-tone="dark"
          className="border-t border-white/[0.08] bg-[#07080d] py-20 sm:py-28"
          aria-labelledby="closing-cta-heading"
        >
          <div className="container-page">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <h2
                  id="closing-cta-heading"
                  className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]"
                >
                  Ready to deploy?
                </h2>
                <p className="mt-4 max-w-xl text-base text-white/60">
                  Launch a bare-metal Ryzen 9 5950X KVM server in Frankfurt, New York, or Singapore — free with BOLTs or dedicated IPv4 from $14/mo.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-white/80 sm:grid-cols-2">
                  {[
                    "13 GB – 96 GB DDR4 ECC RAM",
                    "1-Click Pterodactyl + Cloudflare Tunnel",
                    "No credit card required to start",
                    "Paid Dedicated IPv4 from $14/mo",
                  ].map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <CheckCircleIcon className="h-4 w-4 shrink-0 text-blue-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href={VERTEX_LINKS.panelRegister}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vh-btn-primary px-7 py-3.5 text-sm"
                  >
                    Create Free Server →
                  </a>
                  <Link
                    href="/plans?mode=paid"
                    className="text-sm font-semibold text-white/70 hover:text-white"
                  >
                    Need dedicated IPv4? View Paid Plans →
                  </Link>
                </div>
              </div>

              <div className="vh-glass vh-rounded p-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                    Reverse SSH Relay
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/45 px-4 py-3">
                    <span className="font-mono text-sm text-white select-all">
                      {sshCommand}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySsh}
                      aria-label="Copy SSH command"
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-white/70 hover:text-white"
                    >
                      {copiedSsh ? <Check size={15} className="text-blue-400" /> : <Copy size={15} />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <a
                    href={VERTEX_LINKS.panel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 bg-black/35 px-4 py-3 font-medium text-white/85 hover:border-blue-400/40 hover:text-white"
                  >
                    dash.vertexnodes.top →
                  </a>
                  <a
                    href={VERTEX_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 bg-black/35 px-4 py-3 font-medium text-white/85 hover:border-blue-400/40 hover:text-white"
                  >
                    discord.gg/freevps →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── 11. Simple 4-Column Vertex Footer ── */}
      <footer
        data-hd-tone="dark"
        className="border-t border-white/[0.08] bg-[#05060b] text-white/60"
        aria-label="Site footer"
      >
        <div className="container-page py-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
            <div>
              <Link href="/" className="inline-flex items-center">
                <VertexLogo />
              </Link>
              <p className="mt-3 text-xs leading-relaxed text-white/50">
                Bare-metal AMD Ryzen 9 5950X Proxmox VE KVM hosting. Free via Discord BOLTs or dedicated public IPv4.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Platform
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {SITE_NAV_LINKS.slice(0, 4).map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-white transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Resources
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/guides" className="hover:text-white transition">
                    Pterodactyl Guide
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-white transition">
                    FAQ
                  </Link>
                </li>
                <li>
                  <a href={VERTEX_LINKS.panel} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                    Vertex Panel
                  </a>
                </li>
                <li>
                  <a href={VERTEX_LINKS.discord} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                    Discord
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Legal
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/terms" className="hover:text-white transition">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white transition">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <a href={`mailto:${VERTEX_LINKS.supportEmail}`} className="hover:text-white transition">
                    {VERTEX_LINKS.supportEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-white/40 sm:flex-row sm:items-center">
            <p>© 2026 Vertex Nodes. AMD Ryzen 9 5950X · Proxmox VE KVM.</p>
            <p>Frankfurt · New York · Singapore</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
