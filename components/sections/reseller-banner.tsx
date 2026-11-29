import { ArrowRight, Coins, Layers, Percent, Store } from "lucide-react";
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
          className="plate-card relative overflow-hidden border-line-strong p-6 sm:p-10 lg:p-12"
        >
          <div
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
            style={{ background: "var(--v-glow-primary)" }}
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            {/* Left Column: Models & Value Prop */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-capsule border border-accent/30 bg-accent/12 px-3 py-1 font-mono text-xs font-semibold text-accent">
                <Store className="h-3.5 w-3.5" aria-hidden="true" />
                Crypto-Native B2B Reseller Platform
              </span>

              <h2
                id="reseller-banner-heading"
                className="mt-4 text-headline font-semibold text-text"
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
                    Zero-Cost Partner · $0 Upfront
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
                  <div className="font-mono text-xs font-semibold text-success">
                    Own-Inventory Partner
                  </div>
                  <div className="mt-1 text-base font-semibold text-text">
                    Keep 100% · No Markup Cap
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Bring prepaid wholesale capacity, set unlimited retail pricing,
                    and retain every dollar.
                  </p>
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-row border border-line bg-plate/90 px-3.5 py-2 text-xs text-muted">
                <Percent className="h-3.5 w-3.5 text-bolts" aria-hidden="true" />
                <span>
                  Plus{" "}
                  <strong className="font-semibold text-text">
                    {RESELLER_PROGRAM.referralCommissionPct}% lifetime referral commission
                  </strong>{" "}
                  on referred resellers&apos; net profits.
                </span>
              </div>

              <div className="mt-7">
                <Link
                  href="/resellers"
                  className="group inline-flex h-11 items-center gap-2 rounded-capsule bg-accent px-6 text-sm font-semibold text-accent-contrast shadow-[0_10px_28px_-10px_var(--v-glow-primary)] transition-all hover:brightness-110"
                >
                  <span>Explore Reseller Program</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Column: Storefront Surfaces & Crypto Payout Rails */}
            <div className="space-y-4">
              <div className="rounded-card border border-line bg-surface/80 p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-faint">
                  <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  White-Label Selling Surfaces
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
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-faint">
                    <Coins className="h-3.5 w-3.5 text-bolts" aria-hidden="true" />
                    Crypto Payouts (~$10 Min)
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    NOWPayments · Maxelpay
                  </span>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {RESELLER_PROGRAM.supportedCoins.map((coin) => (
                    <span
                      key={coin.symbol}
                      className="inline-flex items-center gap-1.5 rounded-capsule border border-line-strong bg-plate px-3 py-1 font-mono text-xs font-semibold text-text"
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
