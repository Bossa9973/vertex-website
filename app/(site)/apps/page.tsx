import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "1-Click Apps & Zero-IPv4 Platform Ecosystem",
  description:
    "Deploy Pterodactyl Panel + Wings over Cloudflare Tunnels, Incus VPS Discord Bot with VMGuard anti-crypto-miner protection, Zero-IPv4 sish/tmate/sshx/noVNC terminals, and Eon 24/7 AI + CLI.",
  alternates: { canonical: "/apps" },
  openGraph: {
    title: "1-Click Apps & Platform Ecosystem · Vertex Nodes",
    description:
      "QEMU Guest Agent 1-click Pterodactyl, Incus Bot + VMGuard, Zero-IPv4 terminal stack, and Eon AI + CLI on Ryzen 9 5950X KVM servers.",
    url: "/apps",
  },
};

const PTERO_SHOWCASE_IMAGES = [
  {
    src: "/images/guides/pterodactyl/deploy-modal-ptero.jpg",
    alt: "Vertex Panel 1-click Pterodactyl deploy modal with Cloudflare Tunnel token",
    caption: "Enable Pterodactyl and paste your Cloudflare Tunnel token",
    width: 863,
    height: 980,
    wide: false,
  },
  {
    src: "/images/guides/pterodactyl/deploy-status-installing.jpg",
    alt: "Live QEMU Guest Agent Pterodactyl installation progress",
    caption: "Live QEMU Guest Agent bootstrap progress (~5 min)",
    width: 838,
    height: 611,
    wide: false,
  },
  {
    src: "/images/guides/pterodactyl/deploy-status-ready.jpg",
    alt: "Pterodactyl Panel and Wings deployment ready screen",
    caption: "Panel and Wings online with generated admin login",
    width: 874,
    height: 1024,
    wide: false,
  },
  {
    src: "/images/guides/pterodactyl/discord-dm-ready.png",
    alt: "Discord DM notification with Pterodactyl credentials",
    caption: "Instant Discord DM credentials delivery",
    width: 679,
    height: 420,
    wide: false,
  },
  {
    src: "/images/guides/pterodactyl/cf-tunnel-routes.png",
    alt: "Cloudflare Tunnel Public Hostname routes for Panel localhost:80 and Wings localhost:8080",
    caption: "Zero-IPv4 HTTPS ingress routes (:80 Panel and :8080 Wings)",
    width: 1024,
    height: 462,
    wide: true,
  },
] as const;

const TERMINAL_LAYERS = [
  {
    id: "sish",
    label: "Primary SSH Relay",
    name: "sish Reverse SSH",
    endpoint: VERTEX_LINKS.sshHost,
    command: `ssh root@${VERTEX_LINKS.sshHost}`,
    summary:
      "Native OpenSSH access to Zero-IPv4 VMs routed through ssh.vertexnodes.top for standard terminals, VS Code Remote-SSH, and SCP.",
    points: [
      "Works behind CGNAT, campus Wi-Fi, and NAT-only free VPS tiers",
      "Supports standard SSH key authentication and ~/.ssh/config aliases",
      "Transfers files over SCP without opening public inbound ports",
    ],
  },
  {
    id: "tmate",
    label: "7-Layer Auto-Repair",
    name: "tmate Web SSH + 1-Click Repair",
    endpoint: "Browser + CLI",
    command: "1-Click Repair in Vertex Panel Console",
    summary:
      "Ephemeral SSH and browser shell backed by Vertex's 7-layer repair pipeline if guest networking or socket locks stall.",
    points: [
      "Checks guest agent, DNS, redsocks, binary, keys, and socket locks",
      "Repairs broken sessions directly over QEMU Guest Agent without rebooting",
      "Generates fresh read-write or read-only collaborative links on demand",
    ],
  },
  {
    id: "sshx",
    label: "Multiplayer Shell",
    name: "sshx Real-Time Terminal",
    endpoint: "Encrypted Web Canvas",
    command: "curl -sSf https://sshx.io/get | sh -s run",
    summary:
      "Lightweight browser canvas for collaborative debugging, multi-pane shells, and live cursor presence with your team.",
    points: [
      "Requires no firewall rules or inbound ports on the guest VM",
      "Encrypted browser session suited for pairing on Docker or Pterodactyl",
      "Launches in seconds from any supported Linux template",
    ],
  },
  {
    id: "novnc",
    label: "Hypervisor Rescue",
    name: "Proxmox noVNC / xterm.js",
    endpoint: "Out-of-Band Console",
    command: "dash.vertexnodes.top / Server Console",
    summary:
      "Direct hypervisor-level graphical and serial console built into Vertex Panel for guaranteed emergency recovery.",
    points: [
      "Accessible even when guest networking or ufw/iptables locks you out",
      "Supports ISO installers, GRUB recovery, and kernel boot diagnostics",
      "Available on every Free BOLTs and Paid Dedicated-IPv4 KVM server",
    ],
  },
] as const;

export default function AppsPage() {
  return (
    <div className="relative overflow-hidden bg-black pb-20 pt-[calc(var(--nav-height)+40px)] sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-80"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, var(--v-glow-primary) 0%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.035]"
      />

      <div className="container-page relative z-10 space-y-12 sm:space-y-16">
        {/* Hero */}
        <header className="space-y-6 border-b border-white/[0.08] pb-10">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
              QEMU Guest Agent · Zero-SSH Automation
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
              1-Click Apps &amp; Platform Ecosystem
            </h1>
            <p className="text-base leading-relaxed text-neutral-400 sm:text-lg">
              Vertex KVM servers include hypervisor-level automation over the
              Proxmox QEMU Guest Agent: deploy Pterodactyl over Cloudflare
              Tunnels, run nested Incus containers guarded by VMGuard, reach
              Zero-IPv4 shells from anywhere, and authorize Eon CLI.
            </p>
          </div>

          <nav
            aria-label="App ecosystem sections"
            className="flex flex-wrap gap-2"
          >
            {[
              { href: "#pterodactyl", label: "Pterodactyl + Wings" },
              { href: "#incus-bot", label: "Incus Bot + VMGuard" },
              { href: "#zero-ipv4-ssh", label: "Zero-IPv4 Terminal Stack" },
              { href: "#eon-ai", label: "Eon AI & CLI" },
            ].map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="inline-flex items-center rounded-xl border border-white/[0.08] bg-plate px-3.5 py-2 text-xs font-medium text-neutral-300 transition-colors hover:border-white/20 hover:text-white"
              >
                {anchor.label}
              </a>
            ))}
          </nav>

          {/* Architectural Summary Strip */}
          <div className="plate-card grid grid-cols-2 divide-y divide-white/[0.08] overflow-hidden rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { value: "~5 min", label: "Pterodactyl + Wings bootstrap" },
              { value: "VMGuard", label: "Stratum & CPU abuse enforcement" },
              { value: "4 Layers", label: "sish, tmate Repair, sshx, noVNC" },
              { value: "10 + 2", label: "Free + Pro models in Eon CLI" },
            ].map((stat) => (
              <div key={stat.label} className="p-4 sm:p-5">
                <p className="font-mono text-xl font-semibold text-white sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-neutral-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </header>

        {/* SECTION 1: Pterodactyl Panel + Wings */}
        <section
          id="pterodactyl"
          className="panel-surface overflow-hidden rounded-2xl"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] p-6 sm:p-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                Free · Zero-IPv4 · QEMU Guest Agent Installer
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                Pterodactyl Panel + Wings in One Click
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
                Turn any free or paid Vertex KVM server into a game-server host
                without manual SSH setup or a public IPv4. Paste a Cloudflare
                Zero Trust Tunnel token during deployment and Vertex provisions
                the full stack in about 5 minutes.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/guides#pterodactyl"
                className="panel-btn-secondary inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
              >
                Step-by-step guide
              </Link>
              <a
                href={VERTEX_LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-cta inline-flex h-10 items-center justify-center rounded-xl px-5 text-sm font-medium transition-all hover:brightness-110"
              >
                Deploy in Panel
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Architecture & Port Mapping */}
            <div className="space-y-6 p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  Provisioned Packages
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "Nginx",
                    "MariaDB",
                    "Redis",
                    "PHP 8.3",
                    "Docker",
                    "Pterodactyl Panel",
                    "Wings Daemon",
                    "cloudflared",
                  ].map((pkg) => (
                    <span
                      key={pkg}
                      className="rounded-lg border border-white/[0.08] bg-black/60 px-2.5 py-1 font-mono text-xs text-neutral-200"
                    >
                      {pkg}
                    </span>
                  ))}
                </div>
              </div>

              <div className="panel-well overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 font-mono text-[11px] text-neutral-400">
                  <span>Cloudflare Tunnel Ingress Mapping</span>
                  <span className="text-blue-400">HTTP / TLS at edge</span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-neutral-300">
                  <code>{`# Public Hostname Routes in Zero Trust
panel.yourdomain.com  =>  http://localhost:80    (Pterodactyl Panel)
node1.yourdomain.com  =>  http://localhost:8080  (Wings Daemon API)`}</code>
                </pre>
              </div>

              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-400 marker:text-blue-400">
                <li>
                  No manual SSH login or Let&apos;s Encrypt certificate renewals
                  required.
                </li>
                <li>
                  Streams live ~5-minute installation milestones directly inside
                  Vertex Panel.
                </li>
                <li>
                  Delivers generated admin credentials to your dashboard and
                  linked Discord DM.
                </li>
              </ul>
            </div>

            {/* Real Panel Screenshots respecting natural aspect ratio */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PTERO_SHOWCASE_IMAGES.map((shot) => (
                  <Link
                    key={shot.src}
                    href="/guides#pterodactyl"
                    className={
                      shot.wide
                        ? "group overflow-hidden rounded-xl border border-white/[0.08] bg-black transition-colors hover:border-white/20 sm:col-span-2"
                        : "group overflow-hidden rounded-xl border border-white/[0.08] bg-black transition-colors hover:border-white/20"
                    }
                  >
                    <div className="flex items-center justify-center bg-black p-3">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className={
                          shot.wide
                            ? "h-auto w-full max-h-60 rounded-lg object-contain"
                            : "h-auto w-auto max-h-72 max-w-full rounded-lg object-contain"
                        }
                      />
                    </div>
                    <p className="border-t border-white/[0.08] px-3.5 py-2.5 text-xs text-neutral-400 transition-colors group-hover:text-white">
                      {shot.caption}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Incus VPS Discord Bot + VMGuard */}
        <section
          id="incus-bot"
          className="panel-surface overflow-hidden rounded-2xl"
        >
          <div className="grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="space-y-6 p-6 sm:p-8 lg:col-span-6">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                  Nested Container Host · Paid Included / 3 Links on Free
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                  Incus VPS Discord Bot + VMGuard
                </h2>
                <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
                  Turn a high-RAM Vertex KVM server (32 GB to 96 GB DDR4) into
                  an automated nested Incus container platform controlled via
                  Discord slash commands, with isolated host networking and
                  automatic tmate shell delivery.
                </p>
              </div>

              <div className="divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-black/40">
                {[
                  {
                    title: "Encrypted Bot & Locked Host Ports",
                    desc: "Provisions isolated Incus LXC/VM instances while blocking guest containers from probing host services.",
                  },
                  {
                    title: "Per-Container Resource Limits",
                    desc: "Enforces strict CPU core, memory, and root disk quotas per nested instance from Discord.",
                  },
                  {
                    title: "Built-In tmate Session Delivery",
                    desc: "Every spawned sub-container generates ready-to-connect tmate SSH links directly inside Discord.",
                  },
                  {
                    title: "Transparent Unlock Rules",
                    desc: "Included automatically on Paid Dedicated-IPv4 plans, or unlocked via 3 Shrinkme links on Free tiers.",
                  },
                ].map((item) => (
                  <div key={item.title} className="p-4">
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* VMGuard Architecture Specs (no fabricated log) */}
            <div className="flex flex-col justify-between space-y-6 p-6 sm:p-8 lg:col-span-6">
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                    VMGuard Anti-Crypto-Miner Daemon
                  </p>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">
                    Automated Sub-Container Protection
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-400">
                    Monitors nested Incus processes and outbound connections for
                    cryptominer signatures such as XMRig and Stratum mining
                    pools so downstream tenant abuse does not suspend your host
                    KVM server.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.08] bg-black/50 p-4">
                    <p className="font-mono text-xs font-semibold text-blue-400">
                      ALERT_ONLY
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                      Flags sustained CPU anomalies, XMRig binaries, or Stratum
                      pool traffic and dispatches an incident webhook to your
                      Discord admin channel.
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-500/35 bg-black/50 p-4">
                    <p className="font-mono text-xs font-semibold text-white">
                      TERMINATE_CONFIRMED
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                      Recommended default. Automatically stops and isolates
                      confirmed cryptominer containers while logging full
                      incident metadata to your webhook.
                    </p>
                  </div>
                </div>

                <div className="panel-well overflow-hidden">
                  <div className="border-b border-white/[0.08] px-4 py-2.5 font-mono text-[11px] text-neutral-400">
                    Incus + VMGuard Architecture Profile
                  </div>
                  <dl className="divide-y divide-white/[0.08] text-xs">
                    {[
                      {
                        label: "Container Engine",
                        value: "Incus LXC / VM with per-tenant CPU, RAM & disk caps",
                      },
                      {
                        label: "Host Isolation",
                        value: "NAT bridge with locked host-port firewall rules",
                      },
                      {
                        label: "Enforcement Modes",
                        value: "ALERT_ONLY | TERMINATE_CONFIRMED",
                      },
                      {
                        label: "Alert Channel",
                        value: "Discord webhook notifications on policy match",
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[150px_1fr]"
                      >
                        <dt className="font-mono text-neutral-400">
                          {row.label}
                        </dt>
                        <dd className="font-mono text-neutral-200">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                <span className="text-xs text-neutral-400">
                  Available inside the Server Apps tab on Vertex Panel.
                </span>
                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                >
                  Open Server Apps
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Zero-IPv4 Terminal Stack */}
        <section id="zero-ipv4-ssh" className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                Zero-IPv4 Connectivity Stack
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                Four Terminal Paths Without Port Forwarding
              </h2>
              <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
                Free NAT KVM servers use four independent access paths so you
                always keep shell and rescue control, even if guest firewall
                rules break.
              </p>
            </div>
            <Link
              href="/guides#ssh"
              className="panel-btn-secondary inline-flex h-10 shrink-0 items-center justify-center rounded-xl px-4 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
            >
              SSH &amp; Repair guide
            </Link>
          </div>

          <div className="plate-card grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-2xl md:grid-cols-2 md:divide-x">
            {TERMINAL_LAYERS.map((layer, index) => (
              <div
                key={layer.id}
                className={
                  index >= 2
                    ? "flex flex-col justify-between space-y-5 p-6 sm:p-7 md:border-t md:border-white/[0.08]"
                    : "flex flex-col justify-between space-y-5 p-6 sm:p-7"
                }
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-blue-400">
                      {layer.label}
                    </span>
                    <span className="font-mono text-xs text-neutral-400">
                      {layer.endpoint}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {layer.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-400">
                    {layer.summary}
                  </p>
                  <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-neutral-400 marker:text-blue-400">
                    {layer.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="panel-well px-3.5 py-2.5 font-mono text-xs text-neutral-200">
                  <code>{layer.command}</code>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: Eon 24/7 AI Support & CLI */}
        <section
          id="eon-ai"
          className="panel-surface overflow-hidden rounded-2xl"
        >
          <div className="grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="space-y-6 p-6 sm:p-8 lg:col-span-7">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                  Eon AI Ecosystem
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                  Eon 24/7 Discord Support &amp; Eon CLI
                </h2>
                <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
                  Get immediate technical help in{" "}
                  <span className="font-mono text-white">
                    discord.gg/freevps
                  </span>{" "}
                  from Eon, grounded in Vertex&apos;s knowledge base, and
                  authorize Eon CLI via{" "}
                  <span className="font-mono text-white">
                    dash.vertexnodes.top/device
                  </span>{" "}
                  to access LLM models from your terminal.
                </p>
              </div>

              <div className="grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-xl border border-white/[0.08] bg-black/50 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="p-4 sm:p-5">
                  <p className="font-mono text-2xl font-semibold text-white">
                    10
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">
                    Free LLM Models
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                    Included for verified Vertex accounts authenticated through
                    the OAuth device flow.
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="font-mono text-2xl font-semibold text-blue-400">
                    +2 Pro
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">
                    Paid VPS Bonus Models
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                    Unlocked automatically while your account holds an active
                    Paid Dedicated-IPv4 server.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-6 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <span className="font-mono text-xs font-semibold text-white">
                    OAuth 2.0 Device Flow (/device)
                  </span>
                  <span className="font-mono text-[11px] text-blue-400">
                    Scoped Token
                  </span>
                </div>

                <ol className="list-decimal space-y-2.5 pl-5 text-xs leading-relaxed text-neutral-300 marker:font-mono marker:text-blue-400">
                  <li>
                    Start device authorization from your terminal session to
                    request a one-time user code.
                  </li>
                  <li>
                    Open{" "}
                    <code className="font-mono text-white">
                      {VERTEX_LINKS.panelDevice}
                    </code>{" "}
                    while signed in to Vertex Panel and approve the request.
                  </li>
                  <li>
                    Vertex issues a scoped device token matching your account
                    tier (10 free models, plus 2 Pro models with an active Paid
                    VPS) without exposing your password.
                  </li>
                </ol>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
                <a
                  href={VERTEX_LINKS.panelDevice}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-cta inline-flex h-10 flex-1 items-center justify-center rounded-xl px-4 text-xs font-medium transition-all hover:brightness-110"
                >
                  Open /device Auth
                </a>
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-btn-secondary inline-flex h-10 flex-1 items-center justify-center rounded-xl px-4 text-xs font-medium transition-colors hover:border-white/25 hover:text-white"
                >
                  Ask Eon on Discord
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
