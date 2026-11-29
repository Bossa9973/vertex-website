import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { VertexBoltIcon } from "@/components/vertex-logo";
import { VERTEX_LINKS } from "@/lib/vertex-data";

interface MatrixRow {
  feature: string;
  detail: string;
  freeValue: string;
  freeSub: string;
  paidValue: string;
  paidSub: string;
}

const COMPARISON_ROWS: readonly MatrixRow[] = [
  {
    feature: "Network & IPv4",
    detail: "Connectivity & port forwarding",
    freeValue: "Zero-IPv4 NAT + Tunnels",
    freeSub: "Cloudflare Tunnels, sish (ssh.vertexnodes.top), tmate, sshx, noVNC",
    paidValue: "Dedicated Public IPv4",
    paidSub: "Full port control, direct root SSH, zero NAT restrictions",
  },
  {
    feature: "72-Hour Activity Check",
    detail: "Ongoing server keep-alive policy",
    freeValue: "Required every 72 hours",
    freeSub: "1 Shrinkme.io + Turnstile link (30m grace; 3 links to recover)",
    paidValue: "Zero Activity Checks",
    paidSub: "Completely exempt from 72-hour timers and ad-link renewals",
  },
  {
    feature: "App Ad-Unlocks",
    detail: "1-Click server installers",
    freeValue: "Pterodactyl free · Incus 3 links",
    freeSub: "Pterodactyl 1-click free; Incus Bot + VMGuard unlocks via 3 links",
    paidValue: "Zero Ad Gates",
    paidSub: "Pterodactyl + Wings & Incus Bot + VMGuard unlocked immediately",
  },
  {
    feature: "OS Support",
    detail: "Templates & ISO mounting",
    freeValue: "Linux-Only Templates",
    freeSub: "Ubuntu, Debian, AlmaLinux, Alpine, Arch, Kali (no Windows)",
    paidValue: "Linux & Windows OS",
    paidSub: "Full Linux catalog, Windows Server support, and custom ISOs",
  },
  {
    feature: "Compute Hardware",
    detail: "Hypervisor, CPU & storage",
    freeValue: "AMD Ryzen 9 5950X KVM",
    freeSub: "Proxmox VE KVM · 13–96 GB DDR4 ECC · NVMe Gen4 SSD",
    paidValue: "AMD Ryzen 9 5950X KVM",
    paidSub: "Priority bare-metal host placement · DDR4 ECC · NVMe Gen4",
  },
  {
    feature: "Eon CLI Pro Access",
    detail: "AI coding & workspace models",
    freeValue: "10 Free LLM Models",
    freeSub: "Standard Eon CLI access + 10 BOLTs email verification bonus",
    paidValue: "10 Free + 2 Pro Models",
    paidSub: "Exclusive Eon CLI Pro models unlocked for active paid VPS holders",
  },
  {
    feature: "Billing & Quota",
    detail: "Renewal cycle & settlement",
    freeValue: "Community BOLTs (30-Day)",
    freeSub: "8,000 BOLTs account cap · up to 2 active free instances",
    paidValue: "Crypto-First USD (30-Day)",
    paidSub: "BTC, ETH, SOL, USDT, LTC · custom specs quoted via Discord",
  },
] as const;

export function ComparisonMatrix() {
  return (
    <section
      id="compare"
      aria-labelledby="comparison-matrix-heading"
      className="space-y-6"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
            Side-by-Side Architecture
          </p>
          <h2
            id="comparison-matrix-heading"
            className="text-headline font-semibold tracking-tight text-text"
          >
            Free / BOLTs vs. Paid Dedicated-IPv4
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
            Both tiers run on the exact same bare-metal AMD Ryzen 9 5950X Proxmox KVM
            infrastructure. Upgrade to Paid Dedicated-IPv4 whenever you need direct public
            ports, Windows OS, zero activity checks, or Eon CLI Pro models.
          </p>
        </div>
      </div>

      {/* Responsive Table Container */}
      <div className="plate-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-surface/75">
                <th
                  scope="col"
                  className="w-[26%] px-5 py-4 font-mono text-[11px] font-semibold tracking-wider text-faint uppercase"
                >
                  Capability
                </th>
                <th scope="col" className="w-[37%] px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-inset bg-bolts-soft">
                      <VertexBoltIcon className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text">
                        Free / BOLTs KVM VPS
                      </p>
                      <p className="font-mono text-[11px] text-bolts">
                        1,000 – 8,000 BOLTs / 30d
                      </p>
                    </div>
                  </div>
                </th>
                <th
                  scope="col"
                  className="w-[37%] border-l border-line bg-accent/[0.05] px-5 py-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-inset bg-accent/15 text-accent">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text">
                        Paid Dedicated-IPv4 VPS
                      </p>
                      <p className="font-mono text-[11px] text-accent">
                        Dedicated IPv4 · Crypto-First
                      </p>
                    </div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="transition-colors hover:bg-surface/40"
                >
                  <th scope="row" className="px-5 py-4 align-top">
                    <p className="text-sm font-semibold text-text">{row.feature}</p>
                    <p className="mt-0.5 text-xs font-normal text-faint">
                      {row.detail}
                    </p>
                  </th>
                  <td className="px-5 py-4 align-top">
                    <p className="text-sm font-medium text-text">{row.freeValue}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {row.freeSub}
                    </p>
                  </td>
                  <td className="border-l border-line bg-accent/[0.03] px-5 py-4 align-top">
                    <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-text">
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <span>{row.paidValue}</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {row.paidSub}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer CTA bar inside table card */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-line bg-surface/50 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            Start free with community BOLTs or open a Discord sales ticket for tailored
            dedicated-IPv4 quotes.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-capsule border border-line-strong bg-plate px-4 text-xs font-semibold text-text transition-colors hover:bg-surface"
            >
              <span>Deploy Free Tier</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-capsule bg-accent px-4 text-xs font-semibold text-accent-contrast transition-all hover:brightness-110"
            >
              <span>Request Dedicated IPv4 Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
