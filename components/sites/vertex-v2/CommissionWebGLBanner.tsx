"use client";

import React, { useState } from "react";
import NumberFlow from "@number-flow/react";
import Link from "next/link";
import {
  BrandIcon,
  usePrefersReducedMotion,
  type BrandSlug,
} from "./VertexWebGLPrimitives";
import { VERTEX_V2_CONFIG } from "./vertex-v2-config";
import { useVertexV2Modal } from "./VertexV2Shell";

const PAYOUT_COINS: { slug: BrandSlug; symbol: string }[] = [
  { slug: "tether", symbol: "USDT" },
  { slug: "solana", symbol: "SOL" },
  { slug: "bitcoin", symbol: "BTC" },
  { slug: "litecoin", symbol: "LTC" },
  { slug: "ethereum", symbol: "ETH" },
];

export function CommissionWebGLBanner({
  variant = "commission",
  compact = false,
}: {
  variant?: "brand" | "commission";
  compact?: boolean;
}) {
  const { openSalesModal } = useVertexV2Modal();
  const prefersReducedMotion = usePrefersReducedMotion();
  const cfg = VERTEX_V2_CONFIG.resellerEstimator;

  // Brand ($0 upfront) calculator state
  const [activeClients, setActiveClients] = useState(
    cfg.brand.defaultActiveClients,
  );
  const [markupPct, setMarkupPct] = useState(cfg.brand.defaultMarkupPct);

  // Commission (10% lifetime) calculator state
  const [referredPartners, setReferredPartners] = useState(
    cfg.commission.defaultReferredPartners,
  );
  const [avgMonthlyProfit, setAvgMonthlyProfit] = useState(
    cfg.commission.defaultAvgMonthlyProfitUsd,
  );

  const monthlyBrandProfit = Math.round(
    activeClients * cfg.wholesaleBaselineUsd * (markupPct / 100),
  );
  const yearlyBrandProfit = monthlyBrandProfit * 12;

  const monthlyCommission = Math.round(
    referredPartners * avgMonthlyProfit * cfg.commission.rate,
  );
  const yearlyCommission = monthlyCommission * 12;

  const isBrand = variant === "brand";

  return (
    <div className="vx-hairline-grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
      {/* Left: Reseller Program Copy & Payout Line */}
      <div
        className={`vx-cell vx-cell--canvas ${compact ? "p-6 md:p-8" : "p-6 md:p-10"} flex flex-col justify-between`}
      >
        <div>
          <span className="vx-eyebrow">
            {isBrand ? "RESELLER PROGRAM" : "PARTNER REFERRAL COMMISSION"}
          </span>

          <h2 className="vx-heading-gradient vx-h2 mb-4 max-w-[540px]">
            {isBrand
              ? "Resell Vertex servers under your own brand."
              : "Earn 10% lifetime referral commission."}
          </h2>

          <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed max-w-[520px] mb-7">
            {isBrand
              ? "Sell bare-metal Ryzen 9 5950X KVM servers with $0 upfront deposit and up to 30% custom markup, or bring prepaid capacity for unlimited pricing and 100% checkout revenue."
              : "Refer hosting brands or Discord communities to Vertex and earn 10% of their generated profits for life, paid from Vertex margin so referred partners keep 100% of their payout."}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mb-8">
            <button
              type="button"
              onClick={() => openSalesModal("reseller")}
              className="btn-primary w-full sm:w-auto"
            >
              {isBrand ? "Launch for $0 upfront" : "Claim referral code"}
            </button>
            {isBrand && (
              <Link
                href="/vertex/resellers"
                className="btn-secondary w-full sm:w-auto"
              >
                Explore Reseller Program
              </Link>
            )}
          </div>
        </div>

        <div className="border-t border-[rgba(255,255,255,0.08)] pt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3.5">
            {PAYOUT_COINS.map((coin) => (
              <span
                key={coin.symbol}
                className="inline-flex items-center gap-1.5 vx-mono text-[11px] text-[#E4E4E7]"
              >
                <BrandIcon
                  slug={coin.slug}
                  alt={coin.symbol}
                  monochrome
                  className="w-3.5 h-3.5 opacity-85"
                />
                <span>{coin.symbol}</span>
              </span>
            ))}
          </div>
          <span className="vx-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
            $10 MIN PAYOUT
          </span>
        </div>
      </div>

      {/* Right: Margin / Commission Estimator */}
      <div
        className={`vx-cell ${compact ? "p-6 md:p-8" : "p-6 md:p-10"} flex flex-col justify-between space-y-6`}
      >
        <div className="flex items-center justify-between pb-3.5 border-b border-[rgba(255,255,255,0.08)]">
          <span className="vx-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
            {isBrand ? "MARGIN ESTIMATOR" : "COMMISSION ESTIMATOR"}
          </span>
          <span className="vx-mono text-[11px] text-[#E4E4E7]">
            {isBrand
              ? `$0 DEPOSIT · $${cfg.wholesaleBaselineUsd}/MO BASE`
              : "10% LIFETIME"}
          </span>
        </div>

        {isBrand ? (
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <label htmlFor="vx-reseller-clients" className="text-[#A1A1AA]">
                  Active KVM instances
                </label>
                <span className="vx-mono text-[#F4F4F5] font-medium">
                  {activeClients} servers
                </span>
              </div>
              <input
                id="vx-reseller-clients"
                type="range"
                min={cfg.brand.minClients}
                max={cfg.brand.maxClients}
                step={cfg.brand.clientStep}
                value={activeClients}
                onChange={(e) => setActiveClients(Number(e.target.value))}
                className="vx-range"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <label htmlFor="vx-reseller-markup" className="text-[#A1A1AA]">
                  Custom markup (Zero Cost)
                </label>
                <span className="vx-mono text-[#F4F4F5] font-medium">
                  {markupPct}%
                </span>
              </div>
              <input
                id="vx-reseller-markup"
                type="range"
                min={cfg.brand.minMarkupPct}
                max={cfg.brand.maxMarkupPct}
                step={cfg.brand.markupStep}
                value={markupPct}
                onChange={(e) => setMarkupPct(Number(e.target.value))}
                className="vx-range"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <label htmlFor="vx-ref-partners" className="text-[#A1A1AA]">
                  Referred resellers
                </label>
                <span className="vx-mono text-[#F4F4F5] font-medium">
                  {referredPartners} brands
                </span>
              </div>
              <input
                id="vx-ref-partners"
                type="range"
                min={cfg.commission.minPartners}
                max={cfg.commission.maxPartners}
                value={referredPartners}
                onChange={(e) => setReferredPartners(Number(e.target.value))}
                className="vx-range"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <label htmlFor="vx-ref-profit" className="text-[#A1A1AA]">
                  Avg. monthly profit per partner
                </label>
                <span className="vx-mono text-[#F4F4F5] font-medium">
                  ${avgMonthlyProfit.toLocaleString()}
                </span>
              </div>
              <input
                id="vx-ref-profit"
                type="range"
                min={cfg.commission.minProfitUsd}
                max={cfg.commission.maxProfitUsd}
                step={cfg.commission.profitStepUsd}
                value={avgMonthlyProfit}
                onChange={(e) => setAvgMonthlyProfit(Number(e.target.value))}
                className="vx-range"
              />
            </div>
          </div>
        )}

        {/* Flush 1px-Divided Output Readout + Estimate Disclaimer */}
        <div>
          <div className="vx-hairline-grid grid-cols-2 border border-[rgba(255,255,255,0.08)]">
            <div className="vx-cell vx-cell--canvas p-4">
              <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1">
                {isBrand ? "MONTHLY MARGIN" : "MONTHLY PAYOUT"}
              </div>
              <div className="vx-mono text-[26px] font-semibold text-[#F4F4F5] leading-none">
                $
                <NumberFlow
                  animated={!prefersReducedMotion}
                  value={isBrand ? monthlyBrandProfit : monthlyCommission}
                />
              </div>
            </div>
            <div className="vx-cell vx-cell--canvas p-4">
              <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1">
                ANNUALIZED
              </div>
              <div className="vx-mono text-[26px] font-semibold text-[#E4E4E7] leading-none">
                $
                <NumberFlow
                  animated={!prefersReducedMotion}
                  value={isBrand ? yearlyBrandProfit : yearlyCommission}
                />
              </div>
            </div>
          </div>
          <div className="mt-2.5 vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A]">
            ESTIMATE, NOT A GUARANTEE
          </div>
        </div>
      </div>
    </div>
  );
}
