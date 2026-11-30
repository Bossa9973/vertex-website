import Link from "next/link";

export function HonestModelBand() {
  return (
    <section
      aria-labelledby="honest-model-heading"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#06070a] py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 opacity-[0.035]"
      />
      <div className="container-page relative z-10">
        <div className="max-w-2xl">
          <h2
            id="honest-model-heading"
            className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl"
          >
            How free compute is funded
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base">
            Three mechanisms keep bare-metal Ryzen 9 5950X nodes sustainable for
            active builders.
          </p>
        </div>

        <div className="mt-10 grid divide-y divide-white/[0.08] border-t border-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
          {/* Column 1: Community BOLTs */}
          <div className="flex flex-col justify-between py-6 md:py-8 md:pr-8">
            <div>
              <p className="font-mono text-xs text-neutral-400">
                Community BOLTs
              </p>
              <h3 className="mt-2 text-base font-semibold tracking-tight text-white">
                Earned through Discord activity
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                Valid server invites earn 200 BOLTs each (accounts older than 3
                months), server boosts grant 3,000 to 5,000 BOLTs/mo, and active
                chat quests scale up to the 8,000 BOLTs account cap.
              </p>
            </div>
            <div className="mt-5">
              <Link
                href="/plans#calculator"
                className="text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                Open BOLTs calculator
              </Link>
            </div>
          </div>

          {/* Column 2: 72-Hour Active Check */}
          <div className="flex flex-col justify-between py-6 md:p-8">
            <div>
              <p className="font-mono text-xs text-neutral-400">
                72-hour active check
              </p>
              <h3 className="mt-2 text-base font-semibold tracking-tight text-white">
                Prevents idle RAM hoarding
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                Free instances require one Shrinkme.io and Cloudflare Turnstile
                check every 72 hours, with a 30-minute grace window and up to 15
                days to recover suspended servers.
              </p>
            </div>
            <div className="mt-5">
              <span className="text-xs text-neutral-500">
                Managed in the Vertex Panel renewal modal
              </span>
            </div>
          </div>

          {/* Column 3: Dedicated IPv4 & Resellers */}
          <div className="flex flex-col justify-between py-6 md:py-8 md:pl-8">
            <div>
              <p className="font-mono text-xs text-neutral-400">
                Dedicated IPv4 &amp; Resellers
              </p>
              <h3 className="mt-2 text-base font-semibold tracking-tight text-white">
                Commercial cluster revenue
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                Paid dedicated-IPv4 tiers (from $14/mo in crypto, Linux or
                Windows custom ISOs, exempt from 72-hour checks) and white-label
                resellers fund hardware expansion.
              </p>
            </div>
            <div className="mt-5">
              <a
                href="#plans"
                className="text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                View paid tiers
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
