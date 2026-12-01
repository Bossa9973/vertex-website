import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Coins,
  Layers,
  Server,
  ShieldCheck,
  Store,
  Wallet,
} from "lucide-react";
import { CommissionWebGLBanner } from "@/components/sites/vertex-v2/CommissionWebGLBanner";
import {
  BrandIcon,
  LiquidMetalButton,
  SpotlightSurface,
} from "@/components/sites/vertex-v2/VertexWebGLPrimitives";
import { RESELLER_PROGRAM, VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Crypto-Native VPS Reseller Program",
  description:
    "Launch a white-label VPS brand on Vertex Ryzen 9 KVM nodes with Zero Cost ($0 upfront, up to 30% markup) or Own Inventory (100% revenue, unlimited pricing) and 10% lifetime referrals.",
};

export default function VertexV2ResellersPage() {
  return (
    <>
      {/* Subpage Hero */}
      <section className="pt-32 md:pt-36 pb-16 border-b border-neutral-900">
        <div className="vx-container">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div className="max-w-[600px]">
              <span className="vx-section-tag mb-5">
                <Store className="w-3.5 h-3.5 text-amber-400" />
                B2B Reseller Infrastructure
              </span>
              <h1 className="vx-heading-hero vx-h1 mb-5">
                White-label bare-metal KVM reselling.
              </h1>
              <p className="text-[16px] text-neutral-400 leading-relaxed mb-8">
                Sell Vertex Ryzen 9 5950X KVM servers under your own brand with
                automated Proxmox provisioning, NOWPayments &amp; Maxelpay
                crypto checkout, and a zero-login client mini panel.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <LiquidMetalButton preset="gold" strength={0.85}>
                  <a
                    href={VERTEX_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-3 text-[14.5px] font-semibold text-white no-underline transition-colors"
                  >
                    <BrandIcon slug="discord" alt="Discord" className="w-4 h-4 brightness-200" />
                    Apply on Discord
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </LiquidMetalButton>
                <a
                  href={VERTEX_LINKS.panelReseller}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vx-btn-secondary"
                >
                  Reseller Portal
                  <ArrowUpRight className="w-4 h-4 text-neutral-400" />
                </a>
              </div>
            </div>

            {/* Partner Economics Card */}
            <SpotlightSurface beam beamColor="gold" className="p-6">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-neutral-800">
                <span className="text-[13.5px] font-semibold text-white">
                  Partner economics at a glance
                </span>
                <div className="flex items-center gap-1.5">
                  <BrandIcon slug="tether" alt="USDT" className="w-4 h-4" />
                  <BrandIcon slug="solana" alt="SOL" className="w-4 h-4" />
                  <BrandIcon slug="bitcoin" alt="BTC" className="w-4 h-4" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-neutral-800 bg-black/70 p-4">
                  <div className="vx-mono text-[28px] font-semibold text-white mb-1">
                    $0
                  </div>
                  <div className="text-[12.5px] text-neutral-400">
                    Upfront on Zero Cost
                  </div>
                </div>
                <div className="rounded-xl border border-blue-500/35 bg-blue-950/20 p-4">
                  <div className="vx-mono text-[28px] font-semibold text-blue-400 mb-1">
                    100%
                  </div>
                  <div className="text-[12.5px] text-neutral-300">
                    Revenue on Own Inventory
                  </div>
                </div>
                <div className="rounded-xl border border-amber-500/30 bg-amber-950/15 p-4">
                  <div className="vx-mono text-[28px] font-semibold text-amber-300 mb-1">
                    10%
                  </div>
                  <div className="text-[12.5px] text-neutral-300">
                    Lifetime partner referrals
                  </div>
                </div>
                <div className="rounded-xl border border-neutral-800 bg-black/70 p-4">
                  <div className="vx-mono text-[28px] font-semibold text-emerald-400 mb-1">
                    $10
                  </div>
                  <div className="text-[12.5px] text-neutral-400">
                    Minimum crypto payout
                  </div>
                </div>
              </div>
            </SpotlightSurface>
          </div>
        </div>
      </section>

      {/* Two Partner Models */}
      <section className="py-20">
        <div className="vx-container space-y-12">
          <div className="max-w-[620px]">
            <span className="vx-section-tag mb-4">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              Partner Models
            </span>
            <h2 className="vx-heading-gradient vx-h2 mb-3">
              Zero Cost or Own Inventory.
            </h2>
            <p className="text-[15.5px] text-neutral-400">
              Both models include automated Proxmox VE KVM provisioning,
              NOWPayments + Maxelpay settlement, and the zero-login client mini
              panel.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {RESELLER_PROGRAM.models.map((model, idx) => (
              <SpotlightSurface
                key={model.name}
                beam={idx === 1}
                beamColor="blue"
                className="p-6 md:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-neutral-800">
                    <h3 className="text-[22px] font-semibold text-white">
                      {model.name}
                    </h3>
                    <span
                      className={`vx-mono text-[11.5px] px-3 py-1 rounded-full border ${
                        idx === 1
                          ? "bg-blue-600/20 border-blue-500/40 text-blue-300"
                          : "bg-neutral-900 border-neutral-700 text-neutral-300"
                      }`}
                    >
                      {model.margin}
                    </span>
                  </div>
                  <p className="text-[15px] text-neutral-400 leading-relaxed mb-6">
                    {model.summary}
                  </p>
                  <ul className="space-y-3 list-none p-0 m-0 text-[14px] text-neutral-300">
                    {model.features.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-neutral-800/80">
                  <a
                    href={VERTEX_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      idx === 1
                        ? "vx-btn-primary w-full justify-center"
                        : "vx-btn-secondary w-full justify-center"
                    }
                  >
                    Start as {model.name}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* Signature WebGL 10% Lifetime Referral Commission Banner (Replaces Screenshot #8!) */}
      <section className="py-16 vx-divider">
        <div className="vx-container">
          <CommissionWebGLBanner />
        </div>
      </section>

      {/* Platform Automation Highlights */}
      <section className="py-20 vx-divider">
        <div className="vx-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SpotlightSurface className="p-6">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-blue-400 mb-4">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-semibold text-white mb-2">
                Zero-Login Client Mini Panel
              </h3>
              <p className="text-[14px] text-neutral-400 leading-relaxed">
                Buyers manage power actions, reinstalls, and browser noVNC
                through a signed token URL—no Vertex account required and zero
                upstream branding leaks.
              </p>
            </SpotlightSurface>

            <SpotlightSurface className="p-6">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400 mb-4">
                <Coins className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-semibold text-white mb-2">
                Automated Crypto Settlement
              </h3>
              <p className="text-[14px] text-neutral-400 leading-relaxed mb-4">
                NOWPayments and Maxelpay verify invoices on-chain, provision KVM
                instances immediately, and credit reseller balances in real
                time.
              </p>
              <div className="flex items-center gap-2">
                <BrandIcon slug="tether" alt="USDT" className="w-4 h-4" />
                <BrandIcon slug="solana" alt="SOL" className="w-4 h-4" />
                <BrandIcon slug="bitcoin" alt="BTC" className="w-4 h-4" />
                <BrandIcon slug="litecoin" alt="LTC" className="w-4 h-4" />
                <BrandIcon slug="ethereum" alt="ETH" className="w-4 h-4" />
              </div>
            </SpotlightSurface>

            <SpotlightSurface className="p-6">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-emerald-400 mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-semibold text-white mb-2">
                Dedicated Wholesale Support
              </h3>
              <p className="text-[14px] text-neutral-400 leading-relaxed">
                Direct Discord partner channel, white-label storefront support,
                and priority placement on bare-metal AMD Ryzen 9 5950X clusters.
              </p>
            </SpotlightSurface>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-800 bg-neutral-950/90 p-6">
            <div className="flex items-center gap-3">
              <Wallet className="w-5 h-5 text-blue-400 shrink-0" />
              <span className="text-[14.5px] text-neutral-300">
                Want to review hardware tiers before onboarding your brand?
              </span>
            </div>
            <Link href="/vertex/plans" className="vx-btn-secondary">
              Inspect all 14 KVM plans
              <ArrowRight className="w-4 h-4 text-neutral-400" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
