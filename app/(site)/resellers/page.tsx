import type { Metadata } from "next";
import Link from "next/link";
import { RESELLER_PROGRAM, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Crypto Native VPS Reseller Program",
  description:
    "Sell Vertex Ryzen 9 5950X KVM servers under your own brand. Choose Zero Cost ($0 upfront, up to 30% markup) or Own Inventory (100% revenue credit), earn 10% lifetime referrals, and withdraw in USDT, SOL, BTC, LTC, or ETH.",
  alternates: { canonical: "/resellers" },
  openGraph: {
    title: "Crypto Native VPS Reseller Program · Vertex Nodes",
    description:
      "White label KVM reselling with automated Proxmox provisioning, NOWPayments & Maxelpay crypto checkout, 10% lifetime referrals, and crypto payouts.",
    url: "/resellers",
  },
  twitter: {
    title: "Crypto Native VPS Reseller Program · Vertex Nodes",
    description:
      "Zero Cost or Own Inventory KVM reselling on Ryzen 9 5950X hardware with NOWPayments & Maxelpay settlement.",
  },
};

const DELIVERY_SURFACES = [
  {
    title: "Automated Proxmox provisioning",
    description:
      "Paid orders trigger KVM deployment automatically after crypto confirmation with no manual ticket fulfillment.",
  },
  {
    title: "NOWPayments & Maxelpay checkout",
    description:
      "NOWPayments handles primary crypto settlement with Maxelpay configured as an automatic fallback gateway.",
  },
  {
    title: "White label storefront & checkout links",
    description:
      "Sell through a hosted reseller storefront, single use checkout links, or an embeddable storefront widget.",
  },
  {
    title: "Zero login client mini panel",
    description:
      "Buyers manage power actions, live telemetry, and browser noVNC console via a token authenticated mini panel.",
  },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export default function ResellersPage() {
  return (
    <div className="relative overflow-hidden bg-black">
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-x-0 top-0 h-[420px]"
      />

      {/* Page Header */}
      <section className="relative z-10 border-b border-[#272727] pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono caption-4 text-white/65">
              ./resellers · B2B partner infrastructure
            </p>
            <h1 className="heading-1 text-white">
              White label KVM reselling
            </h1>
            <p className="body-2 max-w-2xl text-white/65">
              Sell Ryzen 9 5950X Proxmox KVM servers under your own brand with
              automated provisioning, crypto settlement via NOWPayments and
              Maxelpay, and a token based client mini panel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className={`panel-cta button-md inline-flex h-10 items-center justify-center px-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] ${FOCUS_RING}`}
            >
              Apply on Discord
            </a>
            <a
              href={VERTEX_LINKS.panelReseller}
              target="_blank"
              rel="noopener noreferrer"
              className={`panel-btn-secondary button-md inline-flex h-10 items-center justify-center px-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] ${FOCUS_RING}`}
            >
              Reseller Portal
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container-page space-y-16 py-12 sm:space-y-20 sm:py-16">
        {/* Partner Models: Connected Hairline Layout */}
        <section
          id="models"
          aria-labelledby="reseller-models-heading"
          className="scroll-mt-28 space-y-6"
        >
          <div className="space-y-2">
            <p className="font-mono caption-4 text-white/65">
              ./models · Partner models
            </p>
            <h2
              id="reseller-models-heading"
              className="heading-2 text-white"
            >
              Zero cost or own inventory
            </h2>
            <p className="body-4 max-w-2xl text-white/65">
              Both tiers share automated Proxmox provisioning, crypto checkout,
              and client delivery. Choose based on whether you draw from shared
              wholesale inventory or bring allocated node capacity.
            </p>
          </div>

          <div className="panel-surface overflow-hidden">
            <div className="grid grid-cols-1 divide-y divide-[#272727] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              {/* Zero Cost Partner */}
              <article className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="title-1 text-white">
                      {RESELLER_PROGRAM.models[0].name.replace(/-/g, " ")}
                    </h3>
                    <span className="rounded border border-[#313131] bg-[#1F1F1F] px-2.5 py-0.5 font-mono caption-4 font-semibold text-white">
                      Up to 30% markup
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                    $0{" "}
                    <span className="font-sans body-4 font-normal text-white/65">
                      upfront · no monthly platform fee
                    </span>
                  </p>

                  <p className="mt-4 body-4 text-white/65">
                    Resell from Vertex&apos;s wholesale KVM inventory with zero
                    capital outlay. Set retail markups up to 30% above base cost
                    and keep 100% of the markup on every confirmed order.
                  </p>

                  <ul className="mt-6 list-disc space-y-2 pl-4 body-4 text-white/80 marker:text-[#A3A3A3]">
                    <li>$0 deposit or recurring platform fee</li>
                    <li>Instant Proxmox provisioning on payment confirmation</li>
                    <li>Custom retail pricing up to 30% above wholesale base</li>
                    <li>Hosted storefront, checkout links, and client mini panel</li>
                  </ul>
                </div>

                <p className="mt-8 border-t border-[#272727] pt-4 caption-4 leading-relaxed text-white/65">
                  <span className="font-semibold text-white">Settlement:</span>{" "}
                  $26 base with a 25% markup ($32.50 retail) retains $26 base
                  and credits{" "}
                  <span className="font-mono font-semibold text-white tabular-nums">
                    +$6.50
                  </span>{" "}
                  to your balance.
                </p>
              </article>

              {/* Own Inventory Partner */}
              <article className="flex flex-col justify-between bg-[#1F1F1F] p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="title-1 text-white">
                      {RESELLER_PROGRAM.models[1].name.replace(/-/g, " ")}
                    </h3>
                    <span className="rounded bg-white px-2.5 py-0.5 font-mono caption-4 font-semibold text-black">
                      No markup ceiling
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                    100%{" "}
                    <span className="font-sans body-4 font-normal text-white/65">
                      of checkout revenue credited
                    </span>
                  </p>

                  <p className="mt-4 body-4 text-white/65">
                    For hosts and agencies operating on prepaid wholesale or
                    allocated node capacity. Set any retail price with no
                    ceiling and retain 100% of every customer payment.
                  </p>

                  <ul className="mt-6 list-disc space-y-2 pl-4 body-4 text-white/80 marker:text-[#A3A3A3]">
                    <li>Prepaid wholesale capacity with no 30% markup cap</li>
                    <li>100% of retail checkout credited to your balance</li>
                    <li>Standalone Next.js storefront and white label mini panel</li>
                    <li>Reserved capacity and priority infrastructure support</li>
                  </ul>
                </div>

                <p className="mt-8 border-t border-[#272727] pt-4 caption-4 leading-relaxed text-white/65">
                  <span className="font-semibold text-white">Settlement:</span>{" "}
                  A $45 retail sale on your allocated capacity credits{" "}
                  <span className="font-mono font-semibold text-white tabular-nums">
                    +$45.00 (100%)
                  </span>{" "}
                  directly to your withdrawable balance.
                </p>
              </article>
            </div>

            {/* 10% Lifetime Referral Band */}
            <div className="flex flex-col gap-3 border-t border-[#272727] bg-[#131209] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="space-y-1">
                <h3 className="title-4 text-white tabular-nums">
                  {RESELLER_PROGRAM.referralCommissionPct}% lifetime referral commission
                </h3>
                <p className="max-w-2xl caption-4 leading-relaxed text-white/65">
                  Refer other resellers to earn an ongoing 10% commission on
                  their generated profits. Paid from Vertex&apos;s share without
                  reducing the referred partner&apos;s payout.
                </p>
              </div>
              <span className="shrink-0 font-mono caption-4 font-semibold text-white tabular-nums">
                10% recurring · lifetime
              </span>
            </div>
          </div>
        </section>

        {/* Provisioning & Checkout Architecture */}
        <section
          id="stack"
          aria-labelledby="delivery-stack-heading"
          className="scroll-mt-28 space-y-6"
        >
          <div className="space-y-2">
            <p className="font-mono caption-4 text-white/65">
              ./stack · Platform stack
            </p>
            <h2
              id="delivery-stack-heading"
              className="heading-2 text-white"
            >
              Checkout &amp; client delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#272727] bg-[#272727] sm:grid-cols-2">
            {DELIVERY_SURFACES.map((surface) => (
              <div key={surface.title} className="bg-[#181818] p-6">
                <h3 className="title-4 text-white">
                  {surface.title}
                </h3>
                <p className="mt-1.5 caption-4 leading-relaxed text-white/65">
                  {surface.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Crypto Gateways & Payout Minimums */}
        <section
          id="payouts"
          aria-labelledby="payouts-heading"
          className="scroll-mt-28 space-y-6"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono caption-4 text-white/65">
                ./payouts · Crypto settlement
              </p>
              <h2
                id="payouts-heading"
                className="heading-2 text-white"
              >
                Gateways &amp; minimum withdrawals
              </h2>
            </div>
            <p className="font-mono caption-4 text-white/65">
              {RESELLER_PROGRAM.paymentGateways.join(" · ")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#272727] bg-[#272727] sm:grid-cols-2 lg:grid-cols-5">
            {RESELLER_PROGRAM.supportedCoins.map((coin) => (
              <div key={coin.symbol} className="bg-[#181818] p-5">
                <p className="font-mono title-3 text-white">
                  {coin.symbol}
                </p>
                <p className="mt-0.5 caption-4 text-white/65">{coin.name}</p>
                <div className="mt-4 border-t border-[#272727] pt-3">
                  <p className="font-mono caption-4 text-white/45">
                    Min withdrawal
                  </p>
                  <p className="mt-0.5 font-mono title-4 text-white tabular-nums">
                    {coin.minWithdraw}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Onboarding CTA */}
        <section className="panel-surface flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl space-y-1.5">
            <h2 className="title-1 text-white">
              Partner onboarding
            </h2>
            <p className="body-4 text-white/65">
              Reseller accounts are vetted manually. Open an onboarding ticket
              on Discord to enable your reseller portal and referral tracking.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/faq"
              className={`panel-btn-secondary button-md inline-flex h-10 items-center px-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] ${FOCUS_RING}`}
            >
              Read FAQ
            </Link>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className={`panel-cta button-md inline-flex h-10 items-center px-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] ${FOCUS_RING}`}
            >
              Join Discord
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
