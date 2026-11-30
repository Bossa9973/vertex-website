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
    freeValue: "Zero IPv4 NAT + Tunnels",
    freeSub: "Cloudflare Tunnels, sish (ssh.vertexnodes.top), tmate, sshx, noVNC",
    paidValue: "Dedicated Public IPv4",
    paidSub: "Full port control, direct root SSH, zero NAT restrictions",
  },
  {
    feature: "72 hour activity check",
    detail: "Keep alive renewal policy",
    freeValue: "Required every 72 hours",
    freeSub: "1 Shrinkme.io + Turnstile link (30m grace; 3 links to recover)",
    paidValue: "Zero activity checks",
    paidSub: "Exempt from 72 hour timers and ad link renewals",
  },
  {
    feature: "App ad unlocks",
    detail: "1 click server installers",
    freeValue: "Pterodactyl free · Incus 3 links",
    freeSub: "Pterodactyl 1 click free; Incus Bot + VMGuard unlocks via 3 links",
    paidValue: "Zero ad gates",
    paidSub: "Pterodactyl + Wings & Incus Bot + VMGuard unlocked immediately",
  },
  {
    feature: "OS support",
    detail: "Templates & ISO mounting",
    freeValue: "Linux only templates",
    freeSub: "Ubuntu 24.04/22.04, Debian 12, AlmaLinux 9, Alpine 3.19, Arch",
    paidValue: "Linux & Windows OS",
    paidSub: "Full Linux catalog, Windows Server support, and custom ISOs",
  },
  {
    feature: "Compute hardware",
    detail: "Hypervisor, CPU & storage",
    freeValue: "AMD Ryzen 9 5950X KVM",
    freeSub: "Proxmox VE KVM · 13 to 96 GB DDR4 ECC · NVMe Gen4 SSD",
    paidValue: "AMD Ryzen 9 5950X KVM",
    paidSub: "Priority bare metal placement · DDR4 ECC · NVMe Gen4 SSD",
  },
  {
    feature: "Eon CLI Pro access",
    detail: "AI coding & workspace models",
    freeValue: "10 Free LLM models",
    freeSub: "Standard Eon CLI access via OAuth device authorization",
    paidValue: "10 Free + 2 Pro models",
    paidSub: "Exclusive Eon CLI Pro models unlocked for active paid holders",
  },
  {
    feature: "Billing & quota",
    detail: "Renewal cycle & settlement",
    freeValue: "Community BOLTs (30 day)",
    freeSub: "8,000 BOLTs account cap · up to 2 active free instances",
    paidValue: "Crypto first USD (30 day)",
    paidSub: "USDT, SOL, BTC, LTC, ETH · custom specs quoted via Discord",
  },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export function ComparisonMatrix() {
  return (
    <section
      id="compare"
      aria-labelledby="comparison-matrix-heading"
      className="scroll-mt-28 space-y-6"
    >
      <div className="space-y-2">
        <p className="font-mono caption-4 text-white/65">
          ./compare · Architecture comparison
        </p>
        <h2
          id="comparison-matrix-heading"
          className="heading-2 text-white"
        >
          Free / BOLTs vs. Paid Dedicated IPv4
        </h2>
        <p className="body-4 max-w-2xl text-white/65">
          Both tiers run on bare metal AMD Ryzen 9 5950X Proxmox KVM nodes.
          Upgrade to Paid Dedicated IPv4 for open ports, Windows OS, zero 72
          hour checks, and Eon CLI Pro models.
        </p>
      </div>

      <div className="panel-surface overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#272727]">
                <th
                  scope="col"
                  className="w-[24%] px-6 py-4 font-mono caption-4 font-semibold text-white/65"
                >
                  Capability
                </th>
                <th scope="col" className="w-[38%] px-6 py-4">
                  <p className="title-4 text-white">
                    Free / BOLTs KVM VPS
                  </p>
                  <p className="mt-0.5 font-mono caption-4 text-white/65 tabular-nums">
                    1,000 to 8,000 BOLTs / 30d
                  </p>
                </th>
                <th
                  scope="col"
                  className="w-[38%] border-l border-[#272727] bg-[#1F1F1F] px-6 py-4"
                >
                  <p className="title-4 text-white">
                    Paid Dedicated IPv4 VPS
                  </p>
                  <p className="mt-0.5 font-mono caption-4 text-white/75">
                    Dedicated IPv4 · Crypto first
                  </p>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#272727]">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F]/60"
                >
                  <th scope="row" className="px-6 py-4 align-top">
                    <p className="title-4 text-white">
                      {row.feature}
                    </p>
                    <p className="mt-0.5 caption-4 text-white/45">
                      {row.detail}
                    </p>
                  </th>
                  <td className="px-6 py-4 align-top">
                    <p className="body-4 font-medium text-white">
                      {row.freeValue}
                    </p>
                    <p className="mt-1 caption-4 leading-relaxed text-white/65">
                      {row.freeSub}
                    </p>
                  </td>
                  <td className="border-l border-[#272727] bg-[#1F1F1F]/50 px-6 py-4 align-top">
                    <p className="body-4 font-semibold text-white">
                      {row.paidValue}
                    </p>
                    <p className="mt-1 caption-4 leading-relaxed text-white/65">
                      {row.paidSub}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Stacked Mobile View */}
        <div className="divide-y divide-[#272727] md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.feature} className="space-y-3 p-5">
              <div>
                <h3 className="title-4 text-white">
                  {row.feature}
                </h3>
                <p className="caption-4 text-white/45">{row.detail}</p>
              </div>
              <div className="grid grid-cols-1 gap-3 border-t border-[#272727] pt-3">
                <div>
                  <p className="font-mono caption-4 text-white/65">
                    Free / BOLTs
                  </p>
                  <p className="mt-0.5 body-4 font-medium text-white">
                    {row.freeValue}
                  </p>
                  <p className="mt-0.5 caption-4 text-white/65">
                    {row.freeSub}
                  </p>
                </div>
                <div className="border-t border-[#272727] pt-3">
                  <p className="font-mono caption-4 text-white">
                    Paid Dedicated IPv4
                  </p>
                  <p className="mt-0.5 body-4 font-semibold text-white">
                    {row.paidValue}
                  </p>
                  <p className="mt-0.5 caption-4 text-white/65">
                    {row.paidSub}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#272727] px-6 py-4 sm:flex-row sm:items-center">
          <p className="caption-4 text-white/65">
            Deploy free with community BOLTs or open a Discord ticket for
            dedicated IPv4 specs.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className={`panel-btn-secondary button-sm inline-flex h-9 items-center px-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] ${FOCUS_RING}`}
            >
              Deploy free tier
            </a>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className={`panel-cta button-sm inline-flex h-9 items-center px-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] ${FOCUS_RING}`}
            >
              Request IPv4 quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
