import Link from "next/link";

export function HonestModelBand() {
  return (
    <section
      aria-labelledby="honest-model-heading"
      className="relative overflow-hidden border-y border-white/[0.08] bg-[#06070a]"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 opacity-[0.035]"
      />

      {/* Header */}
      <div
        data-reveal=""
        className="mx-auto max-w-6xl border-b border-white/[0.07] px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className="max-w-2xl">
          <h2
            id="honest-model-heading"
            className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl"
          >
            How is a 96 GB server actually free?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
            No hidden traps. Three transparent mechanisms fund bare-metal Ryzen 9
            hardware for active builders.
          </p>
        </div>
      </div>

      {/* 3 Connected Architectural Hairline Columns */}
      <div className="mx-auto grid max-w-6xl divide-y divide-white/[0.07] md:grid-cols-3 md:divide-x md:divide-y-0">
        {/* Column 1: Community BOLTs */}
        <div
          data-reveal=""
          className="flex flex-col justify-between p-6 sm:p-8"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-blue-400">
              Community BOLTs
            </span>
            <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
              Earn through genuine participation
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              Invite real members (200 BOLTs each), boost our Discord (3,000 to
              5,000 BOLTs/mo), or complete chat milestones up to the 8,000
              BOLTs cap.
            </p>
          </div>
          <div className="mt-6">
            <Link
              href="/plans#calculator"
              className="inline-flex items-center text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              Open BOLTs calculator →
            </Link>
          </div>
        </div>

        {/* Column 2: 72-Hour Active Check */}
        <div
          data-reveal=""
          style={{ "--delay": "100ms" } as React.CSSProperties}
          className="flex flex-col justify-between p-6 sm:p-8"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
              72-Hour Active Check
            </span>
            <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
              Zero idle resource hoarding
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              One quick Shrinkme + Turnstile check every 72 hours keeps abandoned
              VMs from hoarding real DDR4 RAM, so active builders get serious
              specs.
            </p>
          </div>
          <div className="mt-6">
            <span className="text-xs text-neutral-400">
              Automated in Vertex Panel renewal modal
            </span>
          </div>
        </div>

        {/* Column 3: Paid IPv4 & Resellers */}
        <div
          data-reveal=""
          style={{ "--delay": "200ms" } as React.CSSProperties}
          className="flex flex-col justify-between p-6 sm:p-8"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
              Paid IPv4 &amp; Resellers
            </span>
            <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
              Sustainable commercial funding
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              Dedicated public IPv4 servers (from $14/mo in crypto, zero checks,
              Windows + Linux ISOs) and our white-label reseller network fund
              cluster growth.
            </p>
          </div>
          <div className="mt-6">
            <a
              href="#plans"
              className="inline-flex items-center text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              See paid tiers →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
