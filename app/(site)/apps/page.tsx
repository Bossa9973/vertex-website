import {
  ArrowRight,
  ArrowSquareOut,
  Check,
  Cpu,
  HardDrives,
  LockSimple,
  Stack,
  TerminalWindow,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { PterodactylPreview } from "@/components/apps/pterodactyl-preview";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "One click apps and Zero IPv4 platform ecosystem",
  description:
    "Deploy Pterodactyl Panel and Wings over Cloudflare Tunnels, Incus VPS Discord Bot with VMGuard anti crypto miner defense, Zero IPv4 sish, tmate, sshx, and noVNC terminals, and Eon 24/7 AI plus CLI.",
  alternates: { canonical: "/apps" },
  openGraph: {
    title: "One click apps and platform ecosystem · Vertex Nodes",
    description:
      "QEMU Guest Agent one click Pterodactyl, Incus Bot with VMGuard, Zero IPv4 terminal stack, and Eon AI plus CLI on Ryzen 9 5950X KVM servers.",
    url: "/apps",
  },
};

const CLOUDFLARE_ROUTES = [
  {
    hostname: "panel.yourdomain.com",
    target: "localhost:80 (Pterodactyl Panel)",
  },
  {
    hostname: "node1.yourdomain.com",
    target: "localhost:8080 (Wings Daemon)",
  },
] as const;

const INCUS_FEATURES = [
  {
    title: "Encrypted bot and locked host ports",
    desc: "Provisions isolated Incus LXC and VM instances while blocking guest containers from probing host services.",
    Icon: LockSimple,
  },
  {
    title: "Per sub container resource limits",
    desc: "Enforces strict CPU core, memory, and root disk quotas per nested instance from Discord.",
    Icon: Cpu,
  },
  {
    title: "Built in tmate session delivery",
    desc: "Every spawned sub container generates ready to connect tmate SSH links directly inside Discord.",
    Icon: TerminalWindow,
  },
  {
    title: "Transparent unlock rules",
    desc: "Included automatically on Paid Dedicated IPv4 plans, or unlocked via 3 Shrinkme links on Free tiers.",
    Icon: Stack,
  },
] as const;

const TERMINAL_LAYERS = [
  {
    id: "sish",
    label: "Primary SSH relay",
    name: "sish reverse SSH",
    endpoint: VERTEX_LINKS.sshHost,
    command: `ssh root@${VERTEX_LINKS.sshHost}`,
    summary:
      "Native OpenSSH access to Zero IPv4 NAT VMs routed through ssh.vertexnodes.top for standard terminals, VS Code SSH, and SCP.",
    points: [
      "Works behind CGNAT, campus networks, and NAT only free VPS tiers",
      "Supports standard SSH key authentication and ~/.ssh/config aliases",
      "Transfers files over SCP without opening public inbound ports",
    ],
  },
  {
    id: "tmate",
    label: "7 layer automatic repair",
    name: "tmate web SSH and one click repair",
    endpoint: "Browser and CLI",
    command: "One Click Repair in Vertex Panel Console",
    summary:
      "Ephemeral SSH and browser shell backed by Vertex's 7 layer repair pipeline if guest networking or socket locks stall.",
    points: [
      "Checks guest agent, DNS, redsocks, binary, keys, and socket locks",
      "Repairs broken sessions directly over QEMU Guest Agent without rebooting",
      "Generates fresh read and write or read only collaborative links on demand",
    ],
  },
  {
    id: "sshx",
    label: "Multiplayer shell",
    name: "sshx real time terminal",
    endpoint: "Encrypted web canvas",
    command: "curl -sSf https://sshx.io/get | sh -s run",
    summary:
      "Lightweight browser canvas for collaborative debugging, multi pane shells, and live cursor presence with your team.",
    points: [
      "Requires no firewall rules or inbound ports on the guest VM",
      "Encrypted browser session suited for pairing on Docker or Pterodactyl",
      "Launches in seconds from any supported Linux template",
    ],
  },
  {
    id: "novnc",
    label: "Hypervisor rescue",
    name: "Proxmox noVNC and xterm.js",
    endpoint: "Out of band console",
    command: "dash.vertexnodes.top / Server Console",
    summary:
      "Direct hypervisor level graphical and serial console built into Vertex Panel for guaranteed emergency recovery.",
    points: [
      "Accessible even when guest networking or ufw and iptables locks you out",
      "Supports ISO installers, GRUB recovery, and kernel boot diagnostics",
      "Available on every Free BOLTs and Paid Dedicated IPv4 KVM server",
    ],
  },
] as const;

export default function AppsPage() {
  return (
    <div className="relative overflow-x-clip bg-[#000000] pt-32 pb-20 md:pt-40 sm:pb-24">
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />

      <div className="container-page relative z-10 space-y-16 sm:space-y-20">
        {/* Hero */}
        <header className="space-y-6 border-b border-[#272727] pb-12">
          <div className="space-y-4">
            <p className="font-mono caption-4 text-white/65">
              QEMU Guest Agent · SSH free automation
            </p>
            <h1 className="heading-1 hero-heading-gradient max-w-[680px]">
              One click apps and
              <br />
              platform ecosystem
            </h1>
            <p className="body-3 max-w-[680px] text-white/65">
              Vertex KVM servers include hypervisor level automation over the
              Proxmox QEMU Guest Agent: deploy Pterodactyl over Cloudflare
              Tunnels, run nested Incus sub containers guarded by VMGuard, reach
              Zero IPv4 shells from anywhere, and authorize Eon CLI.
            </p>
          </div>

          <nav
            aria-label="App ecosystem sections"
            className="flex flex-wrap gap-2"
          >
            {[
              { href: "#pterodactyl", label: "Pterodactyl and Wings" },
              { href: "#incus-bot", label: "Incus Bot and VMGuard" },
              { href: "#zero-ipv4-ssh", label: "Zero IPv4 terminal stack" },
              { href: "#eon-ai", label: "Eon AI and CLI" },
            ].map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="inline-flex items-center rounded-lg border border-[#272727] bg-[#181818] px-3 py-2 button-sm text-white/65 transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                {anchor.label}
              </a>
            ))}
          </nav>

          {/* Architectural Summary Strip */}
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#272727] bg-[#272727] sm:grid-cols-4">
            {[
              { value: "5 min", label: "Pterodactyl and Wings bootstrap" },
              { value: "VMGuard", label: "Stratum and CPU abuse guard" },
              { value: "4 layers", label: "sish, tmate repair, sshx, noVNC" },
              { value: "10 + 2", label: "Free and Pro models in Eon CLI" },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#181818] p-4 sm:p-6">
                <p className="font-mono title-1 text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 caption-4 text-white/65">{stat.label}</p>
              </div>
            ))}
          </div>
        </header>

        {/* SECTION 1: Pterodactyl Panel + Wings */}
        <ScrollReveal>
          <section
            id="pterodactyl"
            className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#272727] bg-[#181818]"
          >
            <div className="flex flex-col justify-between gap-6 border-b border-[#272727] p-6 sm:p-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-3">
                <p className="font-mono caption-4 text-white/65">
                  Free · Zero IPv4 · QEMU Guest Agent installer
                </p>
                <h2 className="heading-3 text-white">
                  Pterodactyl Panel and Wings in one click
                </h2>
                <p className="body-3 text-white/65">
                  Turn any free or paid Vertex KVM server into a game server
                  host without manual SSH setup or a public IPv4. Paste a
                  Cloudflare Zero Trust Tunnel token during deployment and
                  Vertex provisions the full stack in about 5 minutes.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={VERTEX_LINKS.panelRegister}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 button-md text-black transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                >
                  <span>Deploy Pterodactyl</span>
                  <ArrowSquareOut
                    className="h-4 w-4 shrink-0"
                    weight="regular"
                    aria-hidden="true"
                  />
                </a>
                <Link
                  href="/guides#pterodactyl"
                  className="inline-flex items-center gap-2 rounded button-md text-white/65 transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <span>Read deployment guide</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0"
                    weight="regular"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#272727] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Architecture & Port Mapping */}
              <div className="min-w-0 space-y-6 p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="font-mono caption-4 text-white/65">
                    Provisioned packages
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
                        className="rounded-lg border border-[#272727] bg-[#000000] px-3 py-1 font-mono caption-4 text-white"
                      >
                        {pkg}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Clean 2-column aligned route table with zero horizontal overflow down to 390px */}
                <div className="overflow-hidden rounded-lg border border-[#272727] bg-[#000000]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#272727] px-4 py-3">
                    <span className="font-mono caption-3 text-white">
                      Cloudflare Tunnel ingress mapping
                    </span>
                    <span className="font-mono caption-5 text-white/65">
                      TLS at edge
                    </span>
                  </div>
                  <div className="hidden grid-cols-2 gap-3 border-b border-[#272727] bg-[#181818] px-4 py-2 font-mono caption-5 text-white/45 sm:grid">
                    <span>Public hostname</span>
                    <span>Origin service</span>
                  </div>
                  <div className="divide-y divide-[#272727]">
                    {CLOUDFLARE_ROUTES.map((route) => (
                      <div
                        key={route.hostname}
                        className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-2 sm:items-center sm:gap-3"
                      >
                        <div className="min-w-0">
                          <span className="block font-mono caption-5 text-white/45 sm:hidden">
                            Public hostname
                          </span>
                          <span className="break-words font-mono caption-4 text-white">
                            {route.hostname}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <span className="block font-mono caption-5 text-white/45 sm:hidden">
                            Origin service
                          </span>
                          <span className="break-words font-mono caption-4 text-white/65 tabular-nums">
                            {route.target}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <ul className="space-y-3 body-6 text-white/65">
                  {[
                    "No manual SSH login or Let's Encrypt certificate renewals required.",
                    "Streams live 5 minute installation milestones directly inside Vertex Panel.",
                    "Delivers generated admin credentials to your dashboard and linked Discord DM.",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-white/65"
                        weight="regular"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Tabbed Native UI Preview */}
              <div className="min-w-0 p-4 sm:p-6 lg:col-span-7 lg:p-8">
                <PterodactylPreview />
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* SECTION 2: Incus VPS Discord Bot + VMGuard */}
        <ScrollReveal>
          <section
            id="incus-bot"
            className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#272727] bg-[#181818]"
          >
            <div className="grid grid-cols-1 divide-y divide-[#272727] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              <div className="min-w-0 space-y-6 p-6 sm:p-8 lg:col-span-6">
                <div className="space-y-3">
                  <p className="font-mono caption-4 text-white/65">
                    Nested container host · Paid included or 3 links on free
                  </p>
                  <h2 className="heading-3 text-white">
                    Incus VPS Discord Bot and VMGuard
                  </h2>
                  <p className="body-3 text-white/65">
                    Turn a high RAM Vertex KVM server (32 GB to 96 GB DDR4) into
                    an automated nested Incus sub container platform controlled
                    via Discord slash commands, with isolated host networking
                    and automatic tmate shell delivery.
                  </p>
                </div>

                <div className="divide-y divide-[#272727] rounded-lg border border-[#272727] bg-[#000000]">
                  {INCUS_FEATURES.map((item) => {
                    const FeatureIcon = item.Icon;
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-3 p-4"
                      >
                        <FeatureIcon
                          className="mt-0.5 h-4 w-4 shrink-0 text-white/65"
                          weight="regular"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <h3 className="title-4 text-white">{item.title}</h3>
                          <p className="mt-1 body-6 text-white/65">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* VMGuard Architecture Specs */}
              <div className="flex min-w-0 flex-col justify-between space-y-6 p-6 sm:p-8 lg:col-span-6">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono caption-4 text-white/65">
                      Anti crypto miner daemon
                    </p>
                    <h3 className="heading-4 text-white">
                      Automated nested container protection
                    </h3>
                    <p className="body-6 text-white/65">
                      Monitors nested Incus processes and outbound connections
                      for crypto miner signatures such as XMRig and Stratum
                      mining pools so downstream tenant abuse does not suspend
                      your host KVM server.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-lg border border-[#272727] bg-[#000000] p-4">
                      <code className="inline-block rounded border border-[#272727] bg-[#181818] px-2 py-1 font-mono caption-3 text-white">
                        ALERT_ONLY
                      </code>
                      <p className="mt-3 body-6 text-white/65">
                        Flags sustained CPU anomalies, XMRig binaries, or
                        Stratum pool traffic and dispatches an incident webhook
                        to your Discord admin channel.
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#313131] bg-[#131209] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <code className="inline-block rounded border border-[#272727] bg-[#000000] px-2 py-1 font-mono caption-3 text-white">
                          TERMINATE_CONFIRMED
                        </code>
                        <span className="font-mono caption-4 text-white/65">
                          Default
                        </span>
                      </div>
                      <p className="mt-3 body-6 text-white/65">
                        Recommended default. Automatically stops and isolates
                        confirmed crypto miner containers while logging full
                        incident metadata to your webhook.
                      </p>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-lg border border-[#272727] bg-[#000000]">
                    <div className="flex items-center gap-2 border-b border-[#272727] px-4 py-3 font-mono caption-3 text-white">
                      <HardDrives
                        className="h-4 w-4 shrink-0 text-white/65"
                        weight="regular"
                        aria-hidden="true"
                      />
                      <span>Incus and VMGuard architecture profile</span>
                    </div>
                    <dl className="divide-y divide-[#272727] caption-4">
                      <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3 sm:gap-3">
                        <dt className="font-mono text-white/65">
                          Container engine
                        </dt>
                        <dd className="font-mono text-white sm:col-span-2">
                          Incus LXC and VM with per tenant CPU, RAM, and disk
                          caps
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3 sm:gap-3">
                        <dt className="font-mono text-white/65">
                          Host isolation
                        </dt>
                        <dd className="font-mono text-white sm:col-span-2">
                          NAT bridge with locked host port firewall rules
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3 sm:gap-3">
                        <dt className="font-mono text-white/65">
                          Enforcement modes
                        </dt>
                        <dd className="flex flex-wrap items-center gap-2 font-mono text-white sm:col-span-2">
                          <code className="rounded border border-[#272727] bg-[#181818] px-2 py-0.5 text-white">
                            ALERT_ONLY
                          </code>
                          <code className="rounded border border-[#272727] bg-[#181818] px-2 py-0.5 text-white">
                            TERMINATE_CONFIRMED
                          </code>
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3 sm:gap-3">
                        <dt className="font-mono text-white/65">
                          Alert channel
                        </dt>
                        <dd className="font-mono text-white sm:col-span-2">
                          Discord webhook notifications on policy match
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#272727] pt-6">
                  <span className="caption-4 text-white/65">
                    Available inside the Server Apps tab on Vertex Panel.
                  </span>
                  <a
                    href={VERTEX_LINKS.panel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded button-sm text-white transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white/65 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    <span>Open Server Apps</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0"
                      weight="regular"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* SECTION 3: Zero IPv4 Terminal Stack */}
        <ScrollReveal>
          <section id="zero-ipv4-ssh" className="scroll-mt-24 space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono caption-4 text-white/65">
                  Zero IPv4 connectivity stack
                </p>
                <h2 className="heading-3 text-white">
                  Four terminal paths without port forwarding
                </h2>
                <p className="body-3 text-white/65">
                  Free NAT KVM servers use four independent access paths so you
                  always keep shell and rescue control, even if guest firewall
                  rules break.
                </p>
              </div>
              <Link
                href="/guides#ssh"
                className="inline-flex shrink-0 items-center gap-2 rounded button-md text-white/65 transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <span>Read SSH and repair guide</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0"
                  weight="regular"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#272727] bg-[#272727] md:grid-cols-2">
              {TERMINAL_LAYERS.map((layer) => (
                <div
                  key={layer.id}
                  className="flex min-w-0 flex-col justify-between space-y-6 bg-[#181818] p-6 sm:p-8"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono caption-3 text-white">
                        {layer.label}
                      </span>
                      <span className="font-mono caption-4 text-white/65">
                        {layer.endpoint}
                      </span>
                    </div>
                    <h3 className="title-2 text-white">{layer.name}</h3>
                    <p className="body-6 text-white/65">{layer.summary}</p>
                    <ul className="space-y-2 body-6 text-white/65">
                      {layer.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-white/45"
                            weight="regular"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-3 rounded-lg border border-[#272727] bg-[#000000] px-4 py-3 font-mono caption-4 text-white">
                    <TerminalWindow
                      className="h-4 w-4 shrink-0 text-white/45"
                      weight="regular"
                      aria-hidden="true"
                    />
                    <code className="min-w-0 break-all">{layer.command}</code>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* SECTION 4: Eon 24/7 AI Support & CLI */}
        <ScrollReveal>
          <section
            id="eon-ai"
            className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#272727] bg-[#181818]"
          >
            <div className="grid grid-cols-1 divide-y divide-[#272727] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              <div className="min-w-0 space-y-6 p-6 sm:p-8 lg:col-span-7">
                <div className="space-y-3">
                  <p className="font-mono caption-4 text-white/65">
                    Eon AI ecosystem
                  </p>
                  <h2 className="heading-3 text-white">
                    Eon 24/7 Discord support and Eon CLI
                  </h2>
                  <p className="body-3 text-white/65">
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

                <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#272727] bg-[#272727] sm:grid-cols-2">
                  <div className="bg-[#000000] p-4 sm:p-6">
                    <p className="font-mono heading-3 text-white tabular-nums">
                      10
                    </p>
                    <p className="mt-1 title-4 text-white">Free LLM models</p>
                    <p className="mt-1 body-6 text-white/65">
                      Included for verified Vertex accounts authenticated
                      through the OAuth device flow.
                    </p>
                  </div>
                  <div className="bg-[#000000] p-4 sm:p-6">
                    <p className="font-mono heading-3 text-white tabular-nums">
                      +2 Pro
                    </p>
                    <p className="mt-1 title-4 text-white">
                      Paid VPS bonus models
                    </p>
                    <p className="mt-1 body-6 text-white/65">
                      Unlocked automatically while your account holds an active
                      Paid Dedicated IPv4 server.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-between space-y-6 p-6 sm:p-8 lg:col-span-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-[#272727] pb-3">
                    <span className="font-mono caption-3 text-white">
                      OAuth 2.0 Device Flow (/device)
                    </span>
                    <span className="font-mono caption-4 text-white/65">
                      Scoped token
                    </span>
                  </div>

                  <ol className="space-y-3 body-6 text-white/65">
                    {[
                      "Start device authorization from your terminal session to request a single use user code.",
                      null,
                      "Vertex issues a scoped device token matching your account tier (10 free models, plus 2 Pro models with an active Paid VPS) without exposing your password.",
                    ].map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="mt-0.5 font-mono caption-4 text-white/45 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>
                          {step ?? (
                            <>
                              Open{" "}
                              <code className="break-all font-mono text-white">
                                {VERTEX_LINKS.panelDevice}
                              </code>{" "}
                              while signed in to Vertex Panel and approve the
                              request.
                            </>
                          )}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-[#272727] pt-6">
                  <a
                    href={VERTEX_LINKS.panelDevice}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 button-md text-black transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                  >
                    <span>Authorize Eon CLI</span>
                    <ArrowSquareOut
                      className="h-4 w-4 shrink-0"
                      weight="regular"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={VERTEX_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded button-md text-white/65 transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    <span>Ask Eon on Discord</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0"
                      weight="regular"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
