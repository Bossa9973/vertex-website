import {
  ArrowUpRight,
  CheckCircle2,
  Coins,
  Globe2,
  Percent,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ProfitSimulator } from "@/components/resellers/profit-simulator";
import { StorefrontPreviews } from "@/components/resellers/storefront-previews";
import { RESELLER_PROGRAM, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Crypto-Native VPS Reseller Program",
  description:
    "Launch a white-label KVM VPS brand on Vertex infrastructure. Choose Zero-Cost ($0 upfront, up to 30% markup) or Own-Inventory (100% revenue credit), earn 10% referral commissions, and withdraw in USDT, SOL, BTC, LTC, or ETH.",
  openGraph: {
    title: "Crypto-Native VPS Reseller Program · Vertex Nodes",
    description:
      "Zero-Cost or Own-Inventory KVM reselling with automated Proxmox provisioning, /pay links, hosted /store storefronts, Shadow DOM embed widget, and zero-login client mini-panel.",
  },
};

export default function ResellersPage() {
  return (
    <div className="relative pb-24 pt-[calc(var(--nav-height)+40px)]">
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-60"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 0%, var(--v-glow-primary) 0%, transparent 72%)",
        }}
      />

      {/* Hero Section */}
      <section className="container-page relative">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-capsule border border-line bg-plate/90 px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
            <Coins className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Crypto-Native B2B VPS Infrastructure</span>
          </div>
          <h1 className="text-display font-semibold text-text">
            {RESELLER_PROGRAM.headline}
          </h1>
          <p className="text-lede text-muted">{RESELLER_PROGRAM.subheadline}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-capsule bg-accent px-6 text-sm font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)] transition-all hover:brightness-110 active:scale-[0.99]"
            >
              <span>Apply on Discord</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#simulator"
              className="inline-flex h-11 items-center gap-2 rounded-capsule border border-line-strong bg-plate px-5 text-sm font-semibold text-text transition-colors hover:bg-surface"
            >
              <span>Simulate Monthly Profit</span>
            </a>
          </div>
        </div>

        {/* Key Numbers Strip */}
        <div
          data-reveal
          className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {[
            { value: "$0 Upfront", label: "Zero-Cost tier (up to 30% markup)" },
            { value: "100%", label: "Revenue credited on Own-Inventory" },
            { value: "10%", label: "Lifetime referral commission on partners" },
            { value: "~$10 USD", label: "Min crypto payout across 5 coins" },
          ].map((item) => (
            <div key={item.label} className="plate-card p-4 sm:p-5">
              <p className="font-mono text-xl font-bold text-text sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Two Business Models Side-by-Side */}
      <section data-reveal className="container-page mt-16 sm:mt-20">
        <div className="space-y-2">
          <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
            Two Business Models
          </p>
          <h2 className="text-headline font-semibold text-text">
            Start at $0 Risk or Scale With Own Inventory
          </h2>
          <p className="max-w-2xl text-sm text-muted sm:text-base">
            Every vetted partner gets automated Proxmox KVM provisioning, NOWPayments &amp; Maxelpay crypto checkout, and white-label client delivery. Pick the financial model that matches your stage.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Model 1: Zero-Cost */}
          <div className="plate-card flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-capsule bg-accent/15 px-3 py-1 font-mono text-xs font-semibold text-accent">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zero-Cost Partner</span>
                </span>
                <span className="font-mono text-xs font-semibold text-bolts">
                  Max 30% Markup Cap
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-4xl font-bold tracking-tight text-text">
                  $0
                </span>
                <span className="text-sm text-muted">
                  upfront · no monthly platform fee
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                Sell directly from Vertex&apos;s wholesale Ryzen 9 5950X KVM inventory with zero upfront capital. Set any markup up to a strict{" "}
                <strong className="text-text">30% ceiling</strong> above base price — when a client pays, Vertex keeps the base cost and credits 100% of your markup straight to your crypto balance.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-muted">
                {RESELLER_PROGRAM.models[0].features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-control border border-line bg-surface/70 p-4 text-xs text-muted">
              <strong className="text-text">How settlement works:</strong> Base $26 + 25% markup ($32.50 retail) → Vertex retains $26 base and credits{" "}
              <span className="font-mono font-semibold text-success">+$6.50</span> to your balance instantly.
            </div>
          </div>

          {/* Model 2: Own-Inventory */}
          <div className="plate-card relative flex flex-col justify-between border-accent/50 p-6 shadow-[0_0_40px_-18px_var(--v-glow-primary)] sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-capsule bg-success-soft px-3 py-1 font-mono text-xs font-semibold text-success">
                  <Server className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Own-Inventory Partner</span>
                </span>
                <span className="font-mono text-xs font-semibold text-success">
                  100% Credited · No Cap
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-4xl font-bold tracking-tight text-text">
                  100%
                </span>
                <span className="text-sm text-muted">
                  of checkout revenue credited to your crypto balance
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                Designed for established hosts and agencies bringing prepaid wholesale or allocated Proxmox node capacity. Set{" "}
                <strong className="text-text">arbitrary custom retail prices</strong> with zero markup ceiling and receive 100% of every client checkout into your withdrawable crypto balance.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-muted">
                {RESELLER_PROGRAM.models[1].features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-control border border-line bg-surface/70 p-4 text-xs text-muted">
              <strong className="text-text">How settlement works:</strong> Sell a VM at $45 retail on your allocated wholesale capacity →{" "}
              <span className="font-mono font-semibold text-success">+$45.00 (100%)</span> credited straight to your crypto balance.
            </div>
          </div>
        </div>

        {/* 10% Referral Commission Banner */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-card border border-line-strong bg-surface p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-row bg-bolts-soft text-bolts">
              <TrendingUp className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-text">
                10% Reseller Referral Commission — Paid From Vertex&apos;s Share
              </h3>
              <p className="max-w-2xl text-sm text-muted">
                Invite other VPS resellers to Vertex and earn an ongoing{" "}
                <span className="font-mono font-semibold text-bolts">10% commission</span> on their generated reseller profits — credited automatically to your same crypto balance without reducing their payout.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-capsule border border-line bg-plate px-3.5 py-1.5 font-mono text-xs font-semibold text-bolts">
            <Percent className="h-3.5 w-3.5" aria-hidden="true" />
            <span>10% Recurring</span>
          </span>
        </div>
      </section>

      {/* Interactive Profit & Referral Simulator */}
      <div data-reveal className="container-page mt-16 sm:mt-20">
        <ProfitSimulator />
      </div>

      {/* White-Label Delivery Surface Previews */}
      <div data-reveal className="container-page mt-16 sm:mt-20">
        <StorefrontPreviews />
      </div>

      {/* Crypto Payment Gateways & Minimum Withdrawals */}
      <section data-reveal className="container-page mt-16 sm:mt-20">
        <div className="plate-card p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-wider text-success uppercase">
                <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Crypto Settlement &amp; Payouts</span>
              </div>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-text">
                Supported Coins &amp; ~$10 USD Minimum Withdrawals
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {RESELLER_PROGRAM.paymentGateways.map((gw) => (
                <span
                  key={gw}
                  className="inline-flex items-center gap-1.5 rounded-capsule border border-line bg-surface px-3 py-1 font-mono text-xs text-muted"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  <span>{gw}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {RESELLER_PROGRAM.supportedCoins.map((coin) => (
              <div
                key={coin.symbol}
                className="rounded-card border border-line bg-surface/60 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-base font-bold text-text">
                    {coin.symbol}
                  </span>
                  <Globe2 className="h-4 w-4 text-faint" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs text-muted">{coin.name}</p>
                <div className="mt-4 border-t border-line pt-3">
                  <p className="font-mono text-[10.5px] text-faint uppercase">
                    Min Withdrawal
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-accent">
                    {coin.minWithdraw}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Onboarding CTA */}
      <section data-reveal className="container-page mt-14">
        <div className="plate-card flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-text">
              Ready to Launch Your White-Label VPS Store?
            </h2>
            <p className="text-sm text-muted">
              Reseller accounts are manually vetted for quality and uptime integrity. Open a reseller onboarding ticket in our Discord community to activate your reseller dashboard, hosted storefront slug, and referral link.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/faq"
              className="inline-flex h-11 items-center rounded-capsule border border-line-strong bg-surface px-5 text-sm font-semibold text-text transition-colors hover:bg-raised"
            >
              Read Reseller FAQ
            </Link>
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-capsule bg-accent px-6 text-sm font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)] transition-all hover:brightness-110"
            >
              <span>Join discord.gg/freevps</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
