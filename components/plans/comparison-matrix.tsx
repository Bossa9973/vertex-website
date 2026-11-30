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
    detail: "Keep-alive renewal policy",
    freeValue: "Required every 72 hours",
    freeSub: "1 Shrinkme.io + Turnstile link (30m grace; 3 links to recover)",
    paidValue: "Zero Activity Checks",
    paidSub: "Exempt from 72-hour timers and ad-link renewals",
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
    freeSub: "Ubuntu 24.04/22.04, Debian 12, AlmaLinux 9, Alpine 3.19, Arch",
    paidValue: "Linux & Windows OS",
    paidSub: "Full Linux catalog, Windows Server support, and custom ISOs",
  },
  {
    feature: "Compute Hardware",
    detail: "Hypervisor, CPU & storage",
    freeValue: "AMD Ryzen 9 5950X KVM",
    freeSub: "Proxmox VE KVM · 13–96 GB DDR4 ECC · NVMe Gen4 SSD",
    paidValue: "AMD Ryzen 9 5950X KVM",
    paidSub: "Priority bare-metal placement · DDR4 ECC · NVMe Gen4 SSD",
  },
  {
    feature: "Eon CLI Pro Access",
    detail: "AI coding & workspace models",
    freeValue: "10 Free LLM Models",
    freeSub: "Standard Eon CLI access via OAuth device authorization",
    paidValue: "10 Free + 2 Pro Models",
    paidSub: "Exclusive Eon CLI Pro models unlocked for active paid holders",
  },
  {
    feature: "Billing & Quota",
    detail: "Renewal cycle & settlement",
    freeValue: "Community BOLTs (30-Day)",
    freeSub: "8,000 BOLTs account cap · up to 2 active free instances",
    paidValue: "Crypto-First USD (30-Day)",
    paidSub: "USDT, SOL, BTC, LTC, ETH · custom specs quoted via Discord",
  },
] as const;

export function ComparisonMatrix() {
  return (
    <section
      id="compare"
      aria-labelledby="comparison-matrix-heading"
      className="space-y-6"
    >
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
          Architecture Comparison
        </p>
        <h2
          id="comparison-matrix-heading"
          className="text-headline font-semibold tracking-tight text-white"
        >
          Free / BOLTs vs. Paid Dedicated-IPv4
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-neutral-400">
          Both tiers run on bare-metal AMD Ryzen 9 5950X Proxmox KVM nodes.
          Upgrade to Paid Dedicated-IPv4 for open ports, Windows OS, zero
          72-hour checks, and Eon CLI Pro models.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]">
        {/* Desktop Table */}
        <div className="hidden md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th
                  scope="col"
                  className="w-[24%] px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400"
                >
                  Capability
                </th>
                <th scope="col" className="w-[38%] px-6 py-4">
                  <p className="text-sm font-semibold text-white">
                    Free / BOLTs KVM VPS
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-amber-400">
                    1,000 – 8,000 BOLTs / 30d
                  </p>
                </th>
                <th
                  scope="col"
                  className="w-[38%] border-l border-white/[0.08] bg-blue-500/[0.04] px-6 py-4"
                >
                  <p className="text-sm font-semibold text-white">
                    Paid Dedicated-IPv4 VPS
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-blue-400">
                    Dedicated IPv4 · Crypto-First
                  </p>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="transition-colors hover:bg-white/[0.02]"
                >
                  <th scope="row" className="px-6 py-4 align-top">
                    <p className="text-sm font-semibold text-white">
                      {row.feature}
                    </p>
                    <p className="mt-0.5 text-xs font-normal text-neutral-500">
                      {row.detail}
                    </p>
                  </th>
                  <td className="px-6 py-4 align-top">
                    <p className="text-sm font-medium text-white">
                      {row.freeValue}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                      {row.freeSub}
                    </p>
                  </td>
                  <td className="border-l border-white/[0.08] bg-blue-500/[0.02] px-6 py-4 align-top">
                    <p className="text-sm font-semibold text-white">
                      {row.paidValue}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                      {row.paidSub}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Stacked Mobile View */}
        <div className="divide-y divide-white/[0.08] md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.feature} className="space-y-3 p-5">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  {row.feature}
                </h3>
                <p className="text-xs text-neutral-500">{row.detail}</p>
              </div>
              <div className="grid grid-cols-1 gap-3 border-t border-white/[0.06] pt-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                    Free / BOLTs
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    {row.freeValue}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-400">
                    {row.freeSub}
                  </p>
                </div>
                <div className="border-t border-white/[0.06] pt-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-blue-400">
                    Paid Dedicated-IPv4
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {row.paidValue}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-400">
                    {row.paidSub}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] px-6 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-neutral-400">
            Deploy free with community BOLTs or open a Discord ticket for
            dedicated-IPv4 specs.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-btn-secondary inline-flex h-9 items-center rounded-xl px-4 text-xs font-medium transition-colors hover:border-white/25 hover:text-white"
            >
              Deploy Free Tier
            </a>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-cta inline-flex h-9 items-center rounded-xl px-4 text-xs font-semibold transition-opacity hover:opacity-95"
            >
              Request IPv4 Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
