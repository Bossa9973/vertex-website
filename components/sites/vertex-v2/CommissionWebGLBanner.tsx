"use client";

import React, { useState } from "react";
import NumberFlow from "@number-flow/react";
import Link from "next/link";
import { ArrowRight, Sparkles, Store, TrendingUp, Wallet } from "lucide-react";
import {
  BrandIcon,
  LiquidMetalButton,
  VertexShaderCanvas,
} from "./VertexWebGLPrimitives";
import { useVertexV2Modal } from "./VertexV2Shell";

export function CommissionWebGLBanner({
  variant = "commission",
  compact = false,
}: {
  variant?: "brand" | "commission";
  compact?: boolean;
}) {
  const { openSalesModal } = useVertexV2Modal();

  // Brand ($0 upfront) calculator state
  const [activeClients, setActiveClients] = useState(25);
  const [markupPct, setMarkupPct] = useState(25);

  // Commission (10% lifetime) calculator state
  const [referredPartners, setReferredPartners] = useState(5);
  const [avgMonthlyProfit, setAvgMonthlyProfit] = useState(800);

  const avgWholesaleUsd = 26; // Dedicated KVM Pro wholesale baseline
  const monthlyBrandProfit = Math.round(
    activeClients * avgWholesaleUsd * (markupPct / 100),
  );
  const yearlyBrandProfit = monthlyBrandProfit * 12;

  const monthlyCommission = Math.round(
    referredPartners * avgMonthlyProfit * 0.1,
  );
  const yearlyCommission = monthlyCommission * 12;

  const isBrand = variant === "brand";

  return (
    <div
      className={`relative rounded-2xl border border-amber-400/25 overflow-hidden bg-black ${compact ? "p-6 md:p-8" : "p-7 md:p-10"}`}
    >
      {/* Live WebGL GLSL Molten Gold / Obsidian / Cobalt Shader */}
      <div className="absolute inset-0 opacity-85 pointer-events-none">
        <VertexShaderCanvas preset="commission" className="w-full h-full" />
      </div>
      {/* Readability Veil */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/72 to-black/55 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent pointer-events-none"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
        {/* Left: Focal Typography & Payout Rails */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-400/30 bg-black/60 backdrop-blur-md text-[12px] font-medium text-amber-200 mb-5">
            {isBrand ? (
              <Store className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            )}
            {isBrand
              ? "Zero-Cost White-Label Reseller"
              : "Lifetime Partner Referral Engine"}
          </div>

          <div className="flex flex-wrap items-baseline gap-4 mb-3">
            <span className="text-[54px] md:text-[70px] font-semibold tracking-[-0.04em] leading-none bg-gradient-to-b from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent">
              {isBrand ? "$0" : "10%"}
            </span>
            <h3 className="text-[24px] md:text-[30px] font-semibold text-white tracking-[-0.025em] leading-tight">
              {isBrand
                ? "Start your own hosting brand"
                : "lifetime referral commission"}
            </h3>
          </div>

          <p className="text-[15px] text-neutral-300 leading-relaxed max-w-[540px] mb-6">
            {isBrand
              ? "Sell bare-metal Ryzen 9 5950X KVM servers under your own name with $0 upfront deposit, up to 30% custom markup, automated Proxmox provisioning, a zero-login client mini panel, and 10% lifetime partner referrals."
              : "Refer other hosting brands or Discord communities to Vertex. Earn 10% of their generated profits for life—paid directly from Vertex's margin so your referred partner keeps 100% of their own payout."}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/55 backdrop-blur-md px-3.5 py-2">
              <Wallet className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-[12.5px] text-neutral-300">
                $10 min withdrawal in:
              </span>
              <div className="inline-flex items-center gap-1.5 pl-1">
                <BrandIcon slug="tether" alt="USDT" className="w-4 h-4" />
                <BrandIcon slug="solana" alt="Solana" className="w-4 h-4" />
                <BrandIcon slug="bitcoin" alt="Bitcoin" className="w-4 h-4" />
                <BrandIcon slug="litecoin" alt="Litecoin" className="w-4 h-4" />
                <BrandIcon slug="ethereum" alt="Ethereum" className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LiquidMetalButton preset="gold">
              <button
                type="button"
                onClick={() => openSalesModal("reseller")}
                className="inline-flex items-center gap-2 rounded-full bg-neutral-950/95 hover:bg-neutral-900 px-5 py-2.5 text-[14px] font-semibold text-white border border-amber-300/30 cursor-pointer transition-colors"
              >
                {isBrand ? "Launch for $0 upfront" : "Claim your referral code"}
                <ArrowRight className="w-4 h-4 text-amber-300" />
              </button>
            </LiquidMetalButton>
            {isBrand ? (
              <Link
                href="/vertex/resellers"
                className="vx-btn-secondary py-2.5 text-[13.5px]"
              >
                Explore Reseller Program
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
              </Link>
            ) : (
              <span className="text-[12.5px] text-neutral-400">
                Automated NOWPayments &amp; Maxelpay payouts
              </span>
            )}
          </div>
        </div>

        {/* Right: Interactive Gold-Accent Profit / Commission Estimator */}
        <div className="rounded-2xl border border-white/12 bg-black/72 backdrop-blur-xl p-5 md:p-6 space-y-5 shadow-2xl">
          <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium text-neutral-200">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              {isBrand ? "Estimate reseller margin" : "Estimate passive payout"}
            </span>
            <span className="vx-mono text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/25 text-amber-200">
              {isBrand ? "$0 deposit" : "10% recurring"}
            </span>
          </div>

          {isBrand ? (
            <>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-[13px] mb-2">
                    <span className="text-neutral-400">Active KVM clients</span>
                    <span className="vx-mono text-white font-medium">
                      {activeClients} servers
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={120}
                    step={5}
                    value={activeClients}
                    onChange={(e) => setActiveClients(Number(e.target.value))}
                    className="vx-range vx-range-gold"
                    aria-label="Active KVM clients"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-[13px] mb-2">
                    <span className="text-neutral-400">
                      Your custom markup (Zero Cost)
                    </span>
                    <span className="vx-mono text-amber-300 font-medium">
                      {markupPct}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={30}
                    step={5}
                    value={markupPct}
                    onChange={(e) => setMarkupPct(Number(e.target.value))}
                    className="vx-range vx-range-gold"
                    aria-label="Custom markup percentage"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl border border-white/10 bg-neutral-950/90 p-3.5">
                  <div className="text-[11.5px] text-neutral-400 mb-1">
                    Monthly profit
                  </div>
                  <div className="vx-mono text-[26px] font-semibold text-amber-300 leading-none">
                    $<NumberFlow value={monthlyBrandProfit} />
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-neutral-950/90 p-3.5">
                  <div className="text-[11.5px] text-neutral-400 mb-1">
                    Annualized
                  </div>
                  <div className="vx-mono text-[26px] font-semibold text-white leading-none">
                    $<NumberFlow value={yearlyBrandProfit} />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-[13px] mb-2">
                    <span className="text-neutral-400">Referred resellers</span>
                    <span className="vx-mono text-white font-medium">
                      {referredPartners} brands
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={25}
                    value={referredPartners}
                    onChange={(e) => setReferredPartners(Number(e.target.value))}
                    className="vx-range vx-range-gold"
                    aria-label="Number of referred resellers"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-[13px] mb-2">
                    <span className="text-neutral-400">
                      Avg. monthly profit per reseller
                    </span>
                    <span className="vx-mono text-white font-medium">
                      ${avgMonthlyProfit.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={200}
                    max={4000}
                    step={100}
                    value={avgMonthlyProfit}
                    onChange={(e) => setAvgMonthlyProfit(Number(e.target.value))}
                    className="vx-range vx-range-gold"
                    aria-label="Average monthly profit per reseller"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl border border-white/10 bg-neutral-950/90 p-3.5">
                  <div className="text-[11.5px] text-neutral-400 mb-1">
                    Monthly payout
                  </div>
                  <div className="vx-mono text-[26px] font-semibold text-amber-300 leading-none">
                    $<NumberFlow value={monthlyCommission} />
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-neutral-950/90 p-3.5">
                  <div className="text-[11.5px] text-neutral-400 mb-1">
                    Annualized
                  </div>
                  <div className="vx-mono text-[26px] font-semibold text-white leading-none">
                    $<NumberFlow value={yearlyCommission} />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
