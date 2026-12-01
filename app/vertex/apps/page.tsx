import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  BrandIcon,
  CopyConfirmPill,
  LiquidMetalButton,
  SpotlightSurface,
  type BrandSlug,
} from "@/components/sites/vertex-v2/VertexWebGLPrimitives";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "1-Click Apps & Zero-IPv4 Ecosystem",
  description:
    "Hypervisor-driven QEMU Guest Agent automation: 1-click Pterodactyl Panel + Wings over Cloudflare Tunnel, Incus + VMGuard nested containers, 4-layer Zero-IPv4 SSH, and Eon AI CLI.",
};

const PTERO_STACK: { name: string; slug: BrandSlug }[] = [
  { name: "Cloudflare", slug: "cloudflare" },
  { name: "Nginx", slug: "nginx" },
  { name: "MariaDB", slug: "mariadb" },
  { name: "Redis", slug: "redis" },
  { name: "PHP 8.3", slug: "php" },
  { name: "Docker", slug: "docker" },
  { name: "Pterodactyl", slug: "pterodactyl" },
];

export default function VertexV2AppsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 md:pt-36 pb-16 border-b border-neutral-900">
        <div className="vx-container">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
            <div className="max-w-[580px]">
              <span className="vx-section-tag mb-5">
                <BrandIcon slug="pterodactyl" alt="Pterodactyl" className="w-4 h-4" />
                1-Click Hypervisor Ecosystem
              </span>
              <h1 className="vx-heading-hero vx-h1 mb-5">
                Zero-SSH apps &amp; nested automation.
              </h1>
              <p className="text-[16px] text-neutral-400 leading-relaxed mb-8">
                Vertex KVM servers run hypervisor-level automation over the
                Proxmox QEMU Guest Agent: 1-click Pterodactyl over Cloudflare
                Tunnels, Incus + VMGuard nested hosts, 4-layer Zero-IPv4 shells,
                and Eon AI CLI.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <LiquidMetalButton preset="chromatic" strength={0.85}>
                  <a
                    href={VERTEX_LINKS.panel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-3 text-[14.5px] font-semibold text-white no-underline transition-colors"
                  >
                    Deploy in Panel
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </LiquidMetalButton>
                <Link href="/vertex/guides#pterodactyl" className="vx-btn-secondary">
                  Read Pterodactyl guide
                  <ArrowRight className="w-4 h-4 text-neutral-400" />
                </Link>
              </div>
            </div>

            <SpotlightSurface beam beamColor="blue" className="p-3">
              <div className="rounded-xl border border-neutral-800 bg-black overflow-hidden">
                <img
                  src="/images/guides/pterodactyl/deploy-status-ready.jpg"
                  alt="Vertex Panel 1-click Pterodactyl Auto-Deploy completion screen"
                  className="w-full max-h-[420px] object-contain bg-[#05060a]"
                />
              </div>
              <div className="grid grid-cols-4 gap-2 pt-3">
                {[
                  { k: "~5 min", v: "Pterodactyl" },
                  { k: "VMGuard", v: "Anti-miner" },
                  { k: "4 layers", v: "Zero-IPv4" },
                  { k: "10 + 2", v: "Eon LLMs" },
                ].map((stat) => (
                  <div
                    key={stat.v}
                    className="rounded-xl border border-neutral-800 bg-black/70 p-2.5 text-center"
                  >
                    <div className="vx-mono text-[13px] font-semibold text-white">
                      {stat.k}
                    </div>
                    <div className="text-[11px] text-neutral-400">{stat.v}</div>
                  </div>
                ))}
              </div>
            </SpotlightSurface>
          </div>
        </div>
      </section>

      {/* 1. Pterodactyl + Wings */}
      <section id="pterodactyl" className="py-20 scroll-mt-24">
        <div className="vx-container">
          <SpotlightSurface className="p-6 md:p-9">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="vx-section-tag mb-4">
                  <BrandIcon slug="cloudflare" alt="Cloudflare" className="w-4 h-4" />
                  Cloudflare Zero Trust Tunnel
                </span>
                <h2 className="vx-heading-gradient vx-h2 mb-4">
                  1-Click Pterodactyl Panel + Wings
                </h2>
                <p className="text-[15px] text-neutral-400 leading-relaxed mb-6">
                  Paste your Cloudflare Zero Trust tunnel token during deploy.
                  Vertex orchestrates the full production game hosting stack
                  over QEMU Guest Agent without opening a single public IPv4
                  port.
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {PTERO_STACK.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-neutral-800 bg-black text-[12.5px] font-medium text-neutral-200"
                    >
                      <BrandIcon slug={item.slug} alt={item.name} className="w-4 h-4" />
                      {item.name}
                    </span>
                  ))}
                </div>

                <Link href="/vertex/guides#pterodactyl" className="vx-btn-secondary">
                  Open step-by-step screenshot guide
                  <ArrowRight className="w-4 h-4 text-neutral-400" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-neutral-800 bg-black p-2">
                  <img
                    src="/images/guides/pterodactyl/deploy-modal-ptero.jpg"
                    alt="Vertex Deploy Modal"
                    className="w-full h-56 object-contain rounded-lg bg-[#05060a]"
                  />
                </div>
                <div className="rounded-xl border border-neutral-800 bg-black p-2">
                  <img
                    src="/images/guides/pterodactyl/cf-tunnel-routes.png"
                    alt="Cloudflare Zero Trust routes"
                    className="w-full h-56 object-contain rounded-lg bg-[#05060a]"
                  />
                </div>
              </div>
            </div>
          </SpotlightSurface>
        </div>
      </section>

      {/* 2. Incus + VMGuard & 3. Zero-IPv4 SSH */}
      <section id="incus-bot" className="py-16 vx-divider scroll-mt-24">
        <div className="vx-container grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SpotlightSurface className="p-6 md:p-8 flex flex-col justify-between">
            <div>
              <span className="vx-section-tag mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Incus Bot + VMGuard
              </span>
              <h3 className="text-[24px] font-semibold text-white mb-3">
                Nested Discord-managed container hosts
              </h3>
              <p className="text-[14.5px] text-neutral-400 leading-relaxed mb-6">
                Run your own nested Incus container fleet on 32 GB to 96 GB
                Ryzen 9 KVM servers with automated Discord slash-command
                management and VMGuard anti-miner protection.
              </p>
              <ul className="space-y-3 list-none p-0 m-0 text-[14px] text-neutral-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">TERMINATE_CONFIRMED</strong>:
                    default policy auto-isolates confirmed Stratum/XMRig
                    containers
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">ALERT_ONLY</strong>: audit
                    mode sends live Discord webhook alerts without killing
                    workloads
                  </span>
                </li>
              </ul>
            </div>
          </SpotlightSurface>

          <SpotlightSurface className="p-6 md:p-8 flex flex-col justify-between">
            <div id="zero-ipv4-ssh" className="scroll-mt-28">
              <span className="vx-section-tag mb-4">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                4-Layer Zero-IPv4 Shell Stack
              </span>
              <h3 className="text-[24px] font-semibold text-white mb-3">
                Always reachable behind NAT
              </h3>
              <p className="text-[14.5px] text-neutral-400 leading-relaxed mb-5">
                Every Free BOLTs VM ships with four independent access layers so
                you never get locked out even without a public IPv4 address.
              </p>
              <div className="grid grid-cols-2 gap-2.5 mb-6 text-[13px]">
                {[
                  { n: "sish SSH Relay", d: "ssh.vertexnodes.top" },
                  { n: "7-Layer tmate", d: "Auto-repair daemon" },
                  { n: "sshx Web Shell", d: "Collaborative terminal" },
                  { n: "Proxmox noVNC", d: "Out-of-band console" },
                ].map((layer) => (
                  <div
                    key={layer.n}
                    className="rounded-xl border border-neutral-800 bg-black p-3"
                  >
                    <div className="font-semibold text-white">{layer.n}</div>
                    <div className="vx-mono text-[11.5px] text-neutral-400">
                      {layer.d}
                    </div>
                  </div>
                ))}
              </div>
              <CopyConfirmPill value={`ssh ${VERTEX_LINKS.sshHost}`} />
            </div>
          </SpotlightSurface>
        </div>
      </section>

      {/* 4. Eon AI & CLI */}
      <section id="eon-ai" className="py-20 vx-divider scroll-mt-24">
        <div className="vx-container">
          <SpotlightSurface beam beamColor="blue" className="p-6 md:p-9">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="vx-section-tag mb-4">
                  <Bot className="w-3.5 h-3.5 text-blue-400" />
                  Eon AI &amp; OAuth /device CLI
                </span>
                <h2 className="vx-heading-gradient vx-h2 mb-4">
                  10 Free LLM models + 2 Pro bonus models
                </h2>
                <p className="text-[15px] text-neutral-400 leading-relaxed mb-6">
                  Authenticate once via{" "}
                  <code className="vx-mono text-neutral-200">
                    dash.vertexnodes.top/device
                  </code>{" "}
                  to run Eon straight from your VPS terminal, plus 24/7 Discord
                  troubleshooting support.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {(
                    [
                      { slug: "openai", name: "OpenAI" },
                      { slug: "claude", name: "Claude" },
                      { slug: "gemini", name: "Gemini" },
                      { slug: "deepseek", name: "DeepSeek" },
                      { slug: "qwen", name: "Qwen" },
                    ] as const
                  ).map((p) => (
                    <span
                      key={p.slug}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-neutral-800 bg-black text-[12.5px] text-neutral-200"
                    >
                      <BrandIcon slug={p.slug} alt={p.name} className="w-4 h-4" />
                      {p.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-800 bg-black p-5 vx-mono text-[13px] space-y-2.5">
                <div className="flex items-center gap-2 text-neutral-500 pb-2 border-b border-neutral-800">
                  <BrandIcon slug="bash" alt="Bash" className="w-4 h-4" />
                  <span>eon-cli · authenticated</span>
                </div>
                <div className="text-neutral-300">
                  $ eon auth login --device
                </div>
                <div className="text-emerald-400">
                  ✓ Linked dash.vertexnodes.top/device (Paid IPv4 · +2 Pro
                  active)
                </div>
                <div className="text-neutral-300">
                  $ eon chat &quot;verify cloudflared tunnel routes&quot;
                </div>
                <div className="text-blue-400">
                  → panel.domain:80 OK · wings.domain:8080 OK · TLS 1.3 healthy
                </div>
              </div>
            </div>
          </SpotlightSurface>
        </div>
      </section>
    </>
  );
}
