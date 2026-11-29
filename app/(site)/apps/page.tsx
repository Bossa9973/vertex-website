import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Box,
  CheckCircle2,
  Cloud,
  Cpu,
  KeyRound,
  Lock,
  Monitor,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "1-Click Apps & Zero-IPv4 Platform Ecosystem",
  description:
    "Deploy Pterodactyl Panel + Wings over Cloudflare Tunnels, Incus VPS Discord Bot with VMGuard anti-crypto-miner protection, Zero-IPv4 sish/tmate/sshx/noVNC terminals, and Eon 24/7 AI + CLI.",
  openGraph: {
    title: "1-Click Apps & Platform Ecosystem · Vertex Nodes",
    description:
      "QEMU Guest Agent 1-click Pterodactyl, Incus Bot + VMGuard, Zero-IPv4 terminal stack, and Eon AI + CLI on Ryzen 9 5950X KVM servers.",
  },
};

const PTERO_SHOWCASE_IMAGES = [
  {
    src: "/images/guides/pterodactyl/deploy-modal-ptero.jpg",
    alt: "Vertex Panel 1-click Pterodactyl deploy modal with Cloudflare Tunnel token",
    caption: "1. Enable Pterodactyl & paste Cloudflare Tunnel token",
    width: 863,
    height: 980,
  },
  {
    src: "/images/guides/pterodactyl/deploy-status-installing.jpg",
    alt: "Live QEMU Guest Agent Pterodactyl installation progress",
    caption: "2. ~5 min live QEMU Guest Agent bootstrap",
    width: 838,
    height: 611,
  },
  {
    src: "/images/guides/pterodactyl/deploy-status-ready.jpg",
    alt: "Pterodactyl Panel and Wings deployment ready screen",
    caption: "3. Panel + Wings online with generated admin login",
    width: 874,
    height: 1024,
  },
  {
    src: "/images/guides/pterodactyl/discord-dm-ready.png",
    alt: "Discord DM notification with Pterodactyl credentials",
    caption: "4. Instant Discord DM credentials delivery",
    width: 679,
    height: 420,
  },
  {
    src: "/images/guides/pterodactyl/cf-tunnel-routes.png",
    alt: "Cloudflare Tunnel Public Hostname routes for Panel localhost:80 and Wings localhost:8080",
    caption: "5. Zero-IPv4 HTTPS routes (:80 Panel & :8080 Wings)",
    width: 1024,
    height: 462,
  },
] as const;

const TERMINAL_LAYERS = [
  {
    id: "sish",
    badge: "Primary SSH",
    name: "sish Reverse SSH Relay",
    endpoint: VERTEX_LINKS.sshHost,
    icon: Terminal,
    summary:
      "Native OpenSSH access to Zero-IPv4 VMs routed through ssh.vertexnodes.top — works with standard terminal clients, VS Code Remote-SSH, and SCP.",
    points: [
      "Replaces fragile legacy SSH tunnels with clean reverse-proxy routing",
      "Works behind CGNAT, campus Wi-Fi, and NAT-only free VPS tiers",
      "Supports standard key auth and persistent ~/.ssh/config aliases",
    ],
  },
  {
    id: "tmate",
    badge: "7-Layer Auto-Repair",
    name: "tmate Web SSH + 1-Click Repair",
    endpoint: "Browser + CLI",
    icon: Wrench,
    summary:
      "Instant ephemeral SSH and browser shell backed by Vertex's 7-layer 1-Click Repair pipeline if guest networking or sockets ever stall.",
    points: [
      "Automated checks across guest agent, DNS, redsocks, binary, keys & sockets",
      "Repairs broken sessions directly over QEMU Guest Agent without a reboot",
      "Generates fresh read-write or read-only collaborative links on demand",
    ],
  },
  {
    id: "sshx",
    badge: "Multiplayer Shell",
    name: "sshx Real-Time Terminal",
    endpoint: "End-to-End Encrypted",
    icon: Sparkles,
    summary:
      "Lightweight browser canvas for fast collaborative debugging, multi-pane shells, and live cursor presence with your dev team.",
    points: [
      "Zero firewall rules or inbound ports required on the VM",
      "Encrypted browser session ideal for pairing on Docker or Pterodactyl setups",
      "Launches in seconds from any Linux template",
    ],
  },
  {
    id: "novnc",
    badge: "Hypervisor Rescue",
    name: "Proxmox noVNC / xterm.js",
    endpoint: "Out-of-Band Console",
    icon: Monitor,
    summary:
      "Direct hypervisor-level graphical and serial console (Coterm) built right into dash.vertexnodes.top for guaranteed emergency recovery.",
    points: [
      "Accessible even when guest networking or UFW/iptables locks you out",
      "Supports ISO installers, GRUB recovery, and kernel boot diagnostics",
      "Available on every Free BOLTs and Paid Dedicated-IPv4 KVM server",
    ],
  },
] as const;

export default function AppsPage() {
  return (
    <div className="relative pb-24 pt-[calc(var(--nav-height)+40px)]">
      {/* Subtle Ambient Header Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-60"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 0%, var(--v-glow-primary) 0%, transparent 72%)",
        }}
      />

      {/* Hero Section */}
      <section className="container-page relative">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-capsule border border-line bg-plate/90 px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>QEMU Guest Agent · Zero-SSH Automation</span>
          </div>
          <h1 className="text-display font-semibold text-text">
            1-Click Apps &amp; Platform Ecosystem
          </h1>
          <p className="text-lede text-muted">
            Every Vertex KVM server ships with hypervisor-level automation — launch full Pterodactyl game panels over Cloudflare Tunnels, spin up nested Incus Discord hosting bots hardened with VMGuard, reach Zero-IPv4 shells from anywhere, and build faster with Eon AI.
          </p>

          {/* Quick Jump Anchors */}
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { href: "#pterodactyl", label: "Pterodactyl + Wings" },
              { href: "#incus-bot", label: "Incus Bot + VMGuard" },
              { href: "#zero-ipv4-ssh", label: "Zero-IPv4 Terminal Stack" },
              { href: "#eon-ai", label: "Eon AI & CLI" },
            ].map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="inline-flex items-center gap-1.5 rounded-capsule border border-line bg-plate px-3.5 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-line-strong hover:text-text"
              >
                <span>{anchor.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Highlights Strip */}
        <div
          data-reveal
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {[
            { value: "~5 min", label: "Live Pterodactyl + Wings install" },
            { value: "VMGuard", label: "Anti-crypto-miner daemon & webhooks" },
            { value: "4 Layers", label: "sish, tmate Repair, sshx & noVNC" },
            { value: "10 + 2", label: "Free + Pro LLM models in Eon CLI" },
          ].map((stat) => (
            <div key={stat.label} className="plate-card p-4 sm:p-5">
              <p className="font-mono text-xl font-bold text-text sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE 1: Pterodactyl Panel + Wings */}
      <section
        id="pterodactyl"
        data-reveal
        className="container-page mt-16 sm:mt-20"
      >
        <div className="plate-card overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-line pb-7 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-capsule bg-success-soft px-3 py-1 font-mono text-[11px] font-semibold text-success">
                  <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Free · Zero-IPv4</span>
                </span>
                <span className="rounded-capsule border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted">
                  QEMU Guest Agent Installer
                </span>
              </div>
              <h2 className="text-headline font-semibold text-text">
                Pterodactyl Panel + Wings in One Click
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Turn any free or paid Vertex KVM server into a production game-server host without touching SSH or renting a public IPv4. Paste a Cloudflare Zero Trust Tunnel token during deployment and Vertex installs the entire stack automatically in roughly 5 minutes.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/guides#pterodactyl"
                className="inline-flex h-10 items-center gap-1.5 rounded-capsule border border-line-strong bg-surface px-4 text-sm font-semibold text-text transition-colors hover:bg-raised"
              >
                <span>Step-by-Step Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-capsule bg-accent px-5 text-sm font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)] transition-all hover:brightness-110"
              >
                <span>Deploy Now</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Automated Stack Pills */}
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-wider text-faint uppercase">
                Provisioned Automatically Over QEMU Guest Agent
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Nginx",
                  "MariaDB",
                  "Redis",
                  "PHP 8.3",
                  "Docker",
                  "Pterodactyl Panel",
                  "Wings Daemon",
                  "cloudflared Tunnel",
                ].map((pkg) => (
                  <span
                    key={pkg}
                    className="rounded-row border border-line bg-surface px-3 py-1.5 font-mono text-xs font-medium text-text"
                  >
                    {pkg}
                  </span>
                ))}
              </div>
              <ul className="space-y-2.5 pt-1 text-sm text-muted">
                {[
                  "Zero SSH login or manual Let's Encrypt cert renewals required",
                  "Live ~5-minute milestone progress stream directly inside Vertex Panel",
                  "Instant Discord DM + dashboard delivery of admin login credentials",
                  "Routes panel.yourdomain.com -> localhost:80 & node1.yourdomain.com -> localhost:8080",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Real Screenshot Preview Strip */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7 xl:grid-cols-3">
              {PTERO_SHOWCASE_IMAGES.map((shot, idx) => (
                <Link
                  key={shot.src}
                  href="/guides#pterodactyl"
                  className={
                    idx === 4
                      ? "group overflow-hidden rounded-card border border-line bg-surface/60 transition-colors hover:border-line-strong sm:col-span-2 xl:col-span-2"
                      : "group overflow-hidden rounded-card border border-line bg-surface/60 transition-colors hover:border-line-strong"
                  }
                >
                  <div className="relative flex h-40 items-center justify-center bg-ink/85 p-2.5">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="max-h-full max-w-full rounded-inset object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="border-t border-line px-3 py-2 text-[11.5px] font-medium text-muted group-hover:text-text">
                    {shot.caption}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE 2: Incus VPS Discord Bot + VMGuard */}
      <section
        id="incus-bot"
        data-reveal
        className="container-page mt-10 sm:mt-12"
      >
        <div className="plate-card grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-capsule bg-bolts-soft px-3 py-1 font-mono text-[11px] font-semibold text-bolts">
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Nested Container Host</span>
              </span>
              <span className="rounded-capsule border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted">
                Included on Paid · 3 Ad-Unlock Links on Free
              </span>
            </div>

            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-text sm:text-3xl">
              Incus VPS Discord Bot + VMGuard Anti-Miner Engine
            </h2>

            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Transform any high-RAM Vertex KVM server (32 GB – 96 GB DDR4) into your own automated nested VPS platform controlled via Discord slash commands — with encrypted container provisioning, integrated tmate terminal sessions, and locked-down host ports.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  icon: Lock,
                  title: "Encrypted Bot & Locked Host Ports",
                  desc: "Provisions isolated Incus LXC/VM instances while preventing guest containers from probing host ports.",
                },
                {
                  icon: Terminal,
                  title: "Built-In tmate Terminal Access",
                  desc: "Every nested sub-container spawns ready-to-use tmate SSH links directly in Discord.",
                },
                {
                  icon: Zap,
                  title: "Transparent Access Rules",
                  desc: "Included out of the box on Paid Dedicated-IPv4 servers, or unlocked via 3 Shrinkme links on Free tiers.",
                },
                {
                  icon: ShieldCheck,
                  title: "Automated Quotas & Lifecycle",
                  desc: "Enforce per-container RAM, CPU, and disk limits straight from your Discord server.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-card border border-line bg-surface/60 p-4"
                  >
                    <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    <h3 className="mt-2.5 text-sm font-semibold text-text">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* VMGuard Security Card */}
          <div className="flex flex-col justify-between rounded-card border border-line-strong bg-surface p-5 sm:p-6 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-line pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-row bg-danger/15 text-danger">
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-text">
                      VMGuard Anti-Crypto-Miner Protection
                    </p>
                    <p className="font-mono text-[11px] text-muted">
                      Real-time container process &amp; Stratum heuristics
                    </p>
                  </div>
                </div>
                <span className="rounded-capsule bg-success-soft px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-success">
                  ACTIVE
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-control border border-line bg-plate p-3.5">
                  <p className="font-mono text-xs font-bold text-bolts">
                    ALERT_ONLY
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Flags suspicious CPU spikes, XMRig signatures, or Stratum pool connections and dispatches an instant Discord webhook alert to admins.
                  </p>
                </div>
                <div className="rounded-control border border-accent/40 bg-plate p-3.5">
                  <p className="font-mono text-xs font-bold text-danger">
                    TERMINATE_CONFIRMED
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Automatically halts and isolates confirmed cryptominer containers to protect your host VPS from abuse suspension + logs webhook details.
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-control border border-line bg-ink">
                <div className="flex items-center justify-between border-b border-line bg-plate/60 px-3.5 py-2 font-mono text-[11px] text-faint">
                  <span>vmguard-daemon.log</span>
                  <span>webhook: enabled</span>
                </div>
                <pre className="overflow-x-auto p-3.5 font-mono text-[11.5px] leading-relaxed text-muted">
                  <code>{`[vmguard] mode=TERMINATE_CONFIRMED scan_interval=10s
[vmguard] container=incus-u4821 cpu=398% match=stratum+tcp
[vmguard] action=STOPPED container=incus-u4821 reason="confirmed_miner"
[webhook] dispatched incident report -> #security-alerts (204 OK)`}</code>
                </pre>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <span className="text-xs text-muted">
                Protects your host account against downstream user abuse.
              </span>
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
              >
                <span>Install from Server Apps</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE 3: Zero-IPv4 Terminal Stack */}
      <section
        id="zero-ipv4-ssh"
        data-reveal
        className="container-page mt-10 sm:mt-12"
      >
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                Zero-IPv4 Connectivity Stack
              </p>
              <h2 className="text-headline font-semibold text-text">
                Four Ways to Reach Every Server — Zero Port Forwarding
              </h2>
              <p className="text-sm text-muted sm:text-base">
                Free NAT servers never lock you out. Vertex layers four redundant access mechanisms so you always have a fast terminal, even if guest networking breaks.
              </p>
            </div>
            <Link
              href="/guides#ssh"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-capsule border border-line-strong bg-plate px-4 text-sm font-semibold text-text transition-colors hover:bg-surface"
            >
              <span>SSH Commands &amp; Repair Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {TERMINAL_LAYERS.map((layer) => {
              const Icon = layer.icon;
              return (
                <div
                  key={layer.id}
                  className="plate-card flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-row border border-line bg-surface text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="rounded-capsule border border-line bg-surface px-2.5 py-0.5 font-mono text-[10.5px] text-muted">
                          {layer.endpoint}
                        </span>
                        <span className="rounded-capsule bg-accent/15 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-accent">
                          {layer.badge}
                        </span>
                      </div>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-text">
                      {layer.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {layer.summary}
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-muted">
                      {layer.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURE 4: Eon 24/7 AI Support & CLI */}
      <section
        id="eon-ai"
        data-reveal
        className="container-page mt-10 sm:mt-12"
      >
        <div className="plate-card grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-capsule bg-accent/15 px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Eon AI Ecosystem</span>
              </span>
              <span className="rounded-capsule bg-bolts-soft px-3 py-1 font-mono text-[11px] font-semibold text-bolts">
                +10 BOLTs Email Verification Bonus
              </span>
            </div>

            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-text sm:text-3xl">
              Eon 24/7 Discord AI Support &amp; Eon CLI
            </h2>

            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Get immediate troubleshooting inside{" "}
              <span className="font-mono text-text">discord.gg/freevps</span> from Eon — trained directly on Vertex&apos;s live knowledge base — and authenticate Eon CLI via{" "}
              <span className="font-mono text-text">dash.vertexnodes.top/device</span> to access developer LLM models straight from your terminal.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-card border border-line bg-surface/60 p-4">
                <p className="font-mono text-2xl font-bold text-text">10</p>
                <p className="mt-1 text-xs font-semibold text-text">
                  Free LLM Models
                </p>
                <p className="mt-1 text-xs text-muted">
                  Included for verified Vertex accounts via Eon CLI device auth.
                </p>
              </div>
              <div className="rounded-card border border-accent/40 bg-surface/60 p-4">
                <p className="font-mono text-2xl font-bold text-accent">+2 Pro</p>
                <p className="mt-1 text-xs font-semibold text-text">
                  Paid VPS Bonus Models
                </p>
                <p className="mt-1 text-xs text-muted">
                  Unlocked automatically while you hold an active Paid VPS.
                </p>
              </div>
              <div className="rounded-card border border-line bg-surface/60 p-4">
                <p className="font-mono text-2xl font-bold text-bolts">+10</p>
                <p className="mt-1 text-xs font-semibold text-text">
                  BOLTs Email Bonus
                </p>
                <p className="mt-1 text-xs text-muted">
                  Verify your email on Vertex Panel to claim +10 BOLTs &amp; unlock CLI auth.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-card border border-line-strong bg-ink p-5 sm:p-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="flex items-center gap-2 font-mono text-xs font-semibold text-text">
                  <KeyRound className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Eon CLI Device Auth (/device)</span>
                </span>
                <span className="font-mono text-[10.5px] text-success">
                  OAuth 2.0 Device Flow
                </span>
              </div>

              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-muted">
                <code>{`$ eon login
> Open https://dash.vertexnodes.top/device
> Enter device code: VTX-94K2

✓ Verified account (email verified: +10 BOLTs)
✓ Unlocked 10 free models + 2 Pro models (Paid VPS)
✓ Ready — run "eon chat" or "eon fix-nginx"`}</code>
              </pre>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-line pt-4">
              <a
                href={`${VERTEX_LINKS.panel}/device`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-control bg-accent px-4 text-xs font-semibold text-accent-contrast transition-all hover:brightness-110"
              >
                <span>Open /device Auth</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={VERTEX_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-control border border-line bg-surface px-4 text-xs font-semibold text-text transition-colors hover:bg-raised"
              >
                <span>Ask Eon on Discord</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
