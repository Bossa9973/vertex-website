import Link from "next/link";
import { RESELLER_PROGRAM } from "@/lib/vertex-data";

export function ResellerBanner() {
  return (
    <section
      aria-labelledby="reseller-banner-heading"
      className="relative border-t border-line py-24 sm:py-32"
    >
      <div className="container-page">
        <div
          data-reveal=""
          className="plate-card relative overflow-hidden border-line-strong border-t-blue-500/35 p-6 sm:p-10 lg:p-12"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            {/* Left Column: Models & Value Prop */}
            <div>
              <p className="text-sm font-medium text-accent">
                Crypto-native B2B reseller platform
              </p>

              <h2
                id="reseller-banner-heading"
                className="mt-3 text-headline font-semibold text-text"
              >
                {RESELLER_PROGRAM.headline}
              </h2>

              <p className="mt-3 text-lede text-muted">
                {RESELLER_PROGRAM.subheadline}
              </p>

              {/* Partner Models + Referral */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-row border border-line bg-surface/80 p-4">
                  <div className="font-mono text-xs font-semibold text-accent">
                    Zero-Cost Partner / $0 Upfront
                  </div>
                  <div className="mt-1 text-base font-semibold text-text">
                    Up to 30% Custom Markup
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Draw from Vertex wholesale inventory with zero deposit and keep
                    100% of your markup.
                  </p>
                </div>

                <div className="rounded-row border border-line bg-surface/80 p-4">
                  <div className="font-mono text-xs font-semibold text-accent-soft">
                    Own-Inventory Partner
                  </div>
                  <div className="mt-1 text-base font-semibold text-text">
                    Keep 100% / No Markup Cap
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Bring prepaid wholesale capacity, set unlimited retail pricing,
                    and retain every dollar.
                  </p>
                </div>
              </div>

              <div className="mt-4 inline-flex items-center rounded-row border border-line bg-plate/90 px-3.5 py-2 text-xs text-muted">
                <span>
                  Plus{" "}
                  <strong className="font-semibold tabular-nums text-text">
                    {RESELLER_PROGRAM.referralCommissionPct}% lifetime referral commission
                  </strong>{" "}
                  on referred resellers&apos; net profits.
                </span>
              </div>

              <div className="mt-7">
                <Link
                  href="/resellers"
                  className="panel-cta inline-flex h-11 items-center px-6 text-sm font-semibold transition-all hover:brightness-110"
                >
                  Explore Reseller Program
                </Link>
              </div>
            </div>

            {/* Right Column: Storefront Surfaces & Crypto Payout Rails */}
            <div className="space-y-4">
              <div className="rounded-card border border-line bg-surface/80 p-5">
                <div className="text-xs font-semibold text-text">
                  White-label selling surfaces
                </div>
                <ul className="mt-4 space-y-3">
                  {RESELLER_PROGRAM.surfaces.map((surface) => (
                    <li
                      key={surface.name}
                      className="rounded-row border border-line bg-plate/90 px-3.5 py-2.5"
                    >
                      <div className="font-mono text-xs font-semibold text-text">
                        {surface.name}
                      </div>
                      <div className="mt-0.5 text-xs text-muted">
                        {surface.description}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-card border border-line bg-surface/80 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-text">
                    Crypto payouts (~$10 min)
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    NOWPayments / Maxelpay
                  </span>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {RESELLER_PROGRAM.supportedCoins.map((coin) => (
                    <span
                      key={coin.symbol}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-plate px-3 py-1 font-mono text-xs font-semibold tabular-nums text-text"
                    >
                      <span>{coin.symbol}</span>
                      <span className="text-[10px] font-normal text-faint">
                        min {coin.minWithdraw}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
