import type { Metadata } from "next";
import Link from "next/link";
import { RESELLER_PROGRAM, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Crypto-Native VPS Reseller Program",
  description:
    "Sell Vertex Ryzen 9 5950X KVM servers under your own brand. Choose Zero-Cost ($0 upfront, up to 30% markup) or Own-Inventory (100% revenue credit), earn 10% lifetime referrals, and withdraw in USDT, SOL, BTC, LTC, or ETH.",
  alternates: { canonical: "/resellers" },
  openGraph: {
    title: "Crypto-Native VPS Reseller Program · Vertex Nodes",
    description:
      "White-label KVM reselling with automated Proxmox provisioning, NOWPayments & Maxelpay crypto checkout, 10% lifetime referrals, and crypto payouts.",
    url: "/resellers",
  },
  twitter: {
    title: "Crypto-Native VPS Reseller Program · Vertex Nodes",
    description:
      "Zero-Cost or Own-Inventory KVM reselling on Ryzen 9 5950X hardware with NOWPayments & Maxelpay settlement.",
  },
};

const DELIVERY_SURFACES = [
  {
    title: "Automated Proxmox Provisioning",
    description:
      "Paid orders trigger KVM deployment automatically after crypto confirmation with no manual ticket fulfillment.",
  },
  {
    title: "NOWPayments & Maxelpay Checkout",
    description:
      "NOWPayments handles primary crypto settlement with Maxelpay configured as an automatic fallback gateway.",
  },
  {
    title: "White-Label Storefront & Checkout Links",
    description:
      "Sell through a hosted reseller storefront, single-use checkout links, or an embeddable storefront widget.",
  },
  {
    title: "Zero-Login Client Mini-Panel",
    description:
      "Buyers manage power actions, live telemetry, and browser noVNC console via a token-authenticated mini-panel.",
  },
] as const;

export default function ResellersPage() {
  return (
    <div className="relative overflow-hidden bg-black">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-80"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, var(--v-glow-primary) 0%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.035]"
      />

      {/* Page Header */}
      <section className="relative z-10 border-b border-white/[0.08] pt-[calc(var(--nav-height)+40px)] pb-10 sm:pt-[calc(var(--nav-height)+56px)] sm:pb-12">
        <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
              B2B Partner Infrastructure
            </p>
            <h1 className="text-display font-semibold tracking-tight text-white">
              White-Label KVM Reselling
            </h1>
            <p className="text-lede max-w-2xl text-neutral-400">
              Sell Ryzen 9 5950X Proxmox KVM servers under your own brand with
              automated provisioning, crypto settlement via NOWPayments and
              Maxelpay, and a token-based client mini-panel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-cta inline-flex h-10 items-center justify-center rounded-xl px-5 text-sm font-semibold transition-opacity hover:opacity-95"
            >
              Apply on Discord
            </a>
            <a
              href={VERTEX_LINKS.panelReseller}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-btn-secondary inline-flex h-10 items-center justify-center rounded-xl px-5 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
            >
              Reseller Portal
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container-page space-y-16 py-12 sm:space-y-20 sm:py-16">
        {/* Partner Models: Connected Hairline Layout */}
        <section aria-labelledby="reseller-models-heading" className="space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
              Partner Models
            </p>
            <h2
              id="reseller-models-heading"
              className="text-headline font-semibold tracking-tight text-white"
            >
              Zero-Cost or Own-Inventory
            </h2>
            <p className="max-w-2xl text-sm text-neutral-400">
              Both tiers share automated Proxmox provisioning, crypto checkout,
              and client delivery. Choose based on whether you draw from shared
              wholesale inventory or bring allocated node capacity.
            </p>
          </div>

          <div className="panel-surface overflow-hidden rounded-2xl border-t-blue-500/35">
            <div className="grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              {/* Zero-Cost Partner */}
              <article className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {RESELLER_PROGRAM.models[0].name}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-blue-400">
                      Up to 30% markup
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-3xl font-bold tracking-tight text-white">
                    $0{" "}
                    <span className="font-sans text-sm font-normal text-neutral-400">
                      upfront · no monthly platform fee
                    </span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    Resell from Vertex&apos;s wholesale KVM inventory with zero
                    capital outlay. Set retail markups up to 30% above base cost
                    and keep 100% of the markup on every confirmed order.
                  </p>

                  <ul className="mt-6 list-disc space-y-2 pl-4 text-sm text-neutral-300 marker:text-neutral-600">
                    <li>$0 deposit or recurring platform fee</li>
                    <li>Instant Proxmox provisioning on payment confirmation</li>
                    <li>Custom retail pricing up to 30% above wholesale base</li>
                    <li>Hosted storefront, checkout links, and client mini-panel</li>
                  </ul>
                </div>

                <p className="mt-8 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-neutral-400">
                  <span className="font-semibold text-white">Settlement:</span>{" "}
                  $26 base with a 25% markup ($32.50 retail) retains $26 base
                  and credits{" "}
                  <span className="font-mono font-semibold text-emerald-400">
                    +$6.50
                  </span>{" "}
                  to your balance.
                </p>
              </article>

              {/* Own-Inventory Partner */}
              <article className="flex flex-col justify-between bg-blue-500/[0.02] p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {RESELLER_PROGRAM.models[1].name}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-emerald-400">
                      No markup ceiling
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-3xl font-bold tracking-tight text-white">
                    100%{" "}
                    <span className="font-sans text-sm font-normal text-neutral-400">
                      of checkout revenue credited
                    </span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    For hosts and agencies operating on prepaid wholesale or
                    allocated node capacity. Set any retail price with no
                    ceiling and retain 100% of every customer payment.
                  </p>

                  <ul className="mt-6 list-disc space-y-2 pl-4 text-sm text-neutral-300 marker:text-neutral-600">
                    <li>Prepaid wholesale capacity with no 30% markup cap</li>
                    <li>100% of retail checkout credited to your balance</li>
                    <li>Standalone Next.js storefront and white-label mini-panel</li>
                    <li>Reserved capacity and priority infrastructure support</li>
                  </ul>
                </div>

                <p className="mt-8 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-neutral-400">
                  <span className="font-semibold text-white">Settlement:</span>{" "}
                  A $45 retail sale on your allocated capacity credits{" "}
                  <span className="font-mono font-semibold text-emerald-400">
                    +$45.00 (100%)
                  </span>{" "}
                  directly to your withdrawable balance.
                </p>
              </article>
            </div>

            {/* 10% Lifetime Referral Band */}
            <div className="flex flex-col gap-3 border-t border-white/[0.08] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-white">
                  {RESELLER_PROGRAM.referralCommissionPct}% Lifetime Referral Commission
                </h3>
                <p className="max-w-2xl text-xs leading-relaxed text-neutral-400">
                  Refer other resellers to earn an ongoing 10% commission on
                  their generated profits. Paid from Vertex&apos;s share without
                  reducing the referred partner&apos;s payout.
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs font-semibold text-amber-400">
                10% recurring · lifetime
              </span>
            </div>
          </div>
        </section>

        {/* Provisioning & Checkout Architecture */}
        <section aria-labelledby="delivery-stack-heading" className="space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
              Platform Stack
            </p>
            <h2
              id="delivery-stack-heading"
              className="text-headline font-semibold tracking-tight text-white"
            >
              Checkout &amp; Client Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
            {DELIVERY_SURFACES.map((surface) => (
              <div key={surface.title} className="bg-[#0b0c10] p-6">
                <h3 className="text-sm font-semibold text-white">
                  {surface.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                  {surface.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Crypto Gateways & Payout Minimums */}
        <section aria-labelledby="payouts-heading" className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                Crypto Settlement
              </p>
              <h2
                id="payouts-heading"
                className="text-headline font-semibold tracking-tight text-white"
              >
                Gateways &amp; Minimum Withdrawals
              </h2>
            </div>
            <p className="font-mono text-xs text-neutral-400">
              {RESELLER_PROGRAM.paymentGateways.join(" · ")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-5">
            {RESELLER_PROGRAM.supportedCoins.map((coin) => (
              <div key={coin.symbol} className="bg-[#0b0c10] p-5">
                <p className="font-mono text-base font-bold text-white">
                  {coin.symbol}
                </p>
                <p className="mt-0.5 text-xs text-neutral-400">{coin.name}</p>
                <div className="mt-4 border-t border-white/[0.08] pt-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    Min Withdrawal
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-blue-400 tabular-nums">
                    {coin.minWithdraw}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Onboarding CTA */}
        <section className="panel-surface flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl space-y-1.5">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Partner Onboarding
            </h2>
            <p className="text-sm text-neutral-400">
              Reseller accounts are vetted manually. Open an onboarding ticket
              on Discord to enable your reseller portal and referral tracking.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/faq"
              className="panel-btn-secondary inline-flex h-10 items-center rounded-xl px-5 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
            >
              Read FAQ
            </Link>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-cta inline-flex h-10 items-center rounded-xl px-5 text-sm font-semibold transition-opacity hover:opacity-95"
            >
              Join Discord
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
