import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CopyConfirmPill } from "@/components/sites/vertex-v2/VertexWebGLPrimitives";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "1-Click Apps & Zero-IPv4 Ecosystem",
  description:
    "Hypervisor-driven QEMU Guest Agent automation: 1-click Pterodactyl Panel + Wings over Cloudflare Tunnel, Incus + VMGuard nested containers, 4-layer Zero-IPv4 SSH, and Eon AI CLI.",
};

const PTERO_STACK = [
  "Cloudflare",
  "Nginx",
  "MariaDB",
  "Redis",
  "PHP 8.3",
  "Docker",
  "Pterodactyl",
] as const;

export default function VertexV2AppsPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 md:p-10 flex flex-col justify-between">
            <div>
              <span className="vx-eyebrow">1-CLICK HYPERVISOR AUTOMATION</span>
              <h1 className="vx-heading-hero vx-h1 mb-4">
                1-click apps and container automation.
              </h1>
              <p className="text-[15.5px] text-[#A1A1AA] leading-relaxed mb-7">
                Vertex KVM servers run hypervisor-level automation over the
                Proxmox QEMU Guest Agent: 1-click Pterodactyl over Cloudflare
                Tunnels, Incus + VMGuard nested hosts, four outbound access
                layers, and Eon AI CLI.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={VERTEX_LINKS.panel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Deploy in Panel
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link href="/vertex/guides#pterodactyl" className="btn-secondary">
                  Read Pterodactyl guide
                  <ArrowRight className="w-4 h-4 text-[#A1A1AA]" />
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t lg:border-t-0 lg:border-l border-[rgba(255,255,255,0.08)] bg-[#0B0B0D] flex flex-col justify-between">
            <div className="h-7 px-3 border-b border-[rgba(255,255,255,0.08)] bg-[#060607] flex items-center justify-between vx-mono text-[11px] text-[#A1A1AA]">
              <span>dash.vertexnodes.top/apps</span>
              <span className="text-[#E4E4E7]">QEMU AGENT</span>
            </div>
            <img
              src="/images/guides/pterodactyl/deploy-status-ready.jpg"
              alt="Vertex Panel 1-click Pterodactyl Auto-Deploy completion screen"
              className="w-full max-h-[380px] object-contain bg-[#060607]"
            />
            <div className="grid grid-cols-4 gap-[1px] bg-[rgba(255,255,255,0.08)] border-t border-[rgba(255,255,255,0.08)]">
              {[
                { k: "~5 min", v: "Pterodactyl" },
                { k: "VMGuard", v: "Anti-miner" },
                { k: "4 layers", v: "Zero-IPv4" },
                { k: "10 + 2", v: "Eon LLMs" },
              ].map((stat) => (
                <div key={stat.v} className="bg-[#0B0B0D] p-3">
                  <div className="vx-mono text-[13px] font-semibold text-[#F4F4F5]">
                    {stat.k}
                  </div>
                  <div className="vx-mono text-[10.5px] text-[#71717A] uppercase">
                    {stat.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 1. Pterodactyl + Wings */}
      <section id="pterodactyl" className="border-b border-[rgba(255,255,255,0.08)] scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)]">
          <div className="bg-[#060607] p-6 md:p-10">
            <span className="eyebrow-tag">CLOUDFLARE ZERO TRUST TUNNEL</span>
            <h2 className="vx-heading-gradient vx-h2 mb-4">
              1-Click Pterodactyl Panel + Wings
            </h2>
            <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed mb-6">
              Paste your Cloudflare Zero Trust tunnel token during deploy. Vertex
              installs the full game hosting stack over QEMU
              Guest Agent without opening a single public IPv4 port.
            </p>

            <div className="flex flex-wrap gap-1.5 mb-7">
              {PTERO_STACK.map((name) => (
                <span
                  key={name}
                  className="px-2.5 py-1 rounded-[2px] border border-[rgba(255,255,255,0.12)] bg-[#0B0B0D] vx-mono text-[11.5px] text-[#E4E4E7]"
                >
                  {name}
                </span>
              ))}
            </div>

            <Link href="/vertex/guides#pterodactyl" className="btn-secondary">
              Open screenshot guide
              <ArrowRight className="w-4 h-4 text-[#A1A1AA]" />
            </Link>
          </div>

          <div className="bg-[#0B0B0D] p-6 md:p-10 flex items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)] w-full">
              <div className="bg-[#060607] p-3">
                <img
                  src="/images/guides/pterodactyl/deploy-modal-ptero.jpg"
                  alt="Vertex Deploy Modal"
                  className="w-full h-56 object-contain bg-[#060607]"
                />
              </div>
              <div className="bg-[#060607] p-3">
                <img
                  src="/images/guides/pterodactyl/cf-tunnel-routes.png"
                  alt="Cloudflare Zero Trust routes"
                  className="w-full h-56 object-contain bg-[#060607]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Incus + VMGuard & 3. Zero-IPv4 SSH */}
      <section id="incus-bot" className="border-b border-[rgba(255,255,255,0.08)] scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)]">
          <div className="bg-[#060607] p-6 md:p-10">
            <span className="eyebrow-tag">INCUS BOT + VMGUARD</span>
            <h3 className="text-[22px] font-semibold text-[#F4F4F5] mb-3">
              Nested Discord-managed container hosts
            </h3>
            <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed mb-6">
              Run your own nested Incus container fleet on 32 GB to 96 GB Ryzen
              9 KVM servers with automated Discord slash-command management and
              VMGuard anti-miner protection.
            </p>
            <div className="divide-y divide-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)]">
              <div className="bg-[#0B0B0D] p-4">
                <div className="vx-mono text-[12px] text-[#F4F4F5] mb-1">
                  TERMINATE_CONFIRMED
                </div>
                <div className="text-[13.5px] text-[#A1A1AA]">
                  Default policy auto-isolates confirmed Stratum/XMRig containers.
                </div>
              </div>
              <div className="bg-[#0B0B0D] p-4">
                <div className="vx-mono text-[12px] text-[#F4F4F5] mb-1">
                  ALERT_ONLY
                </div>
                <div className="text-[13.5px] text-[#A1A1AA]">
                  Audit mode sends live Discord webhook alerts without killing workloads.
                </div>
              </div>
            </div>
          </div>

          <div id="zero-ipv4-ssh" className="bg-[#0B0B0D] p-6 md:p-10 scroll-mt-28">
            <span className="eyebrow-tag">4-LAYER ZERO-IPV4 SHELL STACK</span>
            <h3 className="text-[22px] font-semibold text-[#F4F4F5] mb-3">
              Always reachable behind NAT
            </h3>
            <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed mb-5">
              Every Free BOLTs VM ships with four independent access layers so
              you never get locked out even without a public IPv4 address.
            </p>
            <div className="grid grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)] mb-6">
              {[
                { n: "sish SSH Relay", d: "ssh.vertexnodes.top" },
                { n: "7-Layer tmate", d: "Auto-repair daemon" },
                { n: "sshx Web Shell", d: "Collaborative terminal" },
                { n: "Proxmox noVNC", d: "Out-of-band console" },
              ].map((layer) => (
                <div key={layer.n} className="bg-[#060607] p-3.5">
                  <div className="text-[13px] font-semibold text-[#F4F4F5]">
                    {layer.n}
                  </div>
                  <div className="vx-mono text-[11.5px] text-[#A1A1AA]">
                    {layer.d}
                  </div>
                </div>
              ))}
            </div>
            <CopyConfirmPill value={`ssh ${VERTEX_LINKS.sshHost}`} />
          </div>
        </div>
      </section>

      {/* 4. Eon AI & CLI */}
      <section id="eon-ai" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)]">
          <div className="bg-[#060607] p-6 md:p-10">
            <span className="eyebrow-tag">EON AI &amp; OAUTH /DEVICE CLI</span>
            <h2 className="vx-heading-gradient vx-h2 mb-4">
              10 Free LLM models + 2 Pro bonus models
            </h2>
            <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed mb-6">
              Authenticate once via{" "}
              <code className="vx-mono text-[#E4E4E7]">
                dash.vertexnodes.top/device
              </code>{" "}
              to run Eon straight from your VPS terminal, plus 24/7 Discord
              troubleshooting support.
            </p>
            <div className="flex flex-wrap items-center gap-2 vx-mono text-[11.5px] text-[#E4E4E7]">
              {["OPENAI", "CLAUDE", "GEMINI", "DEEPSEEK", "QWEN"].map((p) => (
                <span
                  key={p}
                  className="px-2.5 py-1 rounded-[2px] border border-[rgba(255,255,255,0.12)] bg-[#0B0B0D]"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#0B0B0D] p-6 md:p-10 flex flex-col justify-center gap-4">
            <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A]">
              CLI DEVICE LOGIN
            </div>
            <CopyConfirmPill value="eon auth login --device" className="w-full" />
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 border-t border-[rgba(255,255,255,0.08)] text-[13px]">
              {[
                { provider: "OpenAI", tier: "FREE" },
                { provider: "Anthropic", tier: "PRO" },
                { provider: "Google", tier: "FREE" },
                { provider: "DeepSeek", tier: "FREE" },
                { provider: "Alibaba", tier: "PRO" },
              ].map((item) => (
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
      </section>
    </>
  );
}
