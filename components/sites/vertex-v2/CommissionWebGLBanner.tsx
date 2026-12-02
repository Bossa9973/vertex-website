"use client";

import React, { useState } from "react";
import NumberFlow from "@number-flow/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VERTEX_V2_CONFIG } from "./vertex-v2-config";
import { useVertexV2Modal } from "./VertexV2Shell";

export function CommissionWebGLBanner({
  variant = "commission",
  compact = false,
}: {
  variant?: "brand" | "commission";
  compact?: boolean;
}) {
  const { openSalesModal } = useVertexV2Modal();
  const cfg = VERTEX_V2_CONFIG.resellerEstimator;

  // Brand ($0 upfront) calculator state
  const [activeClients, setActiveClients] = useState(cfg.brand.defaultActiveClients);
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
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-[1px] bg-[rgba(255,255,255,0.08)]">
      {/* Left: Bare-Metal Reseller Economics */}
      <div className={`bg-[#060607] ${compact ? "p-6 md:p-8" : "p-6 md:p-10"} flex flex-col justify-between`}>
        <div>
          <span className="eyebrow-tag">
            {isBrand
              ? "WHITE-LABEL RESELLER INFRASTRUCTURE"
              : "LIFETIME PARTNER REFERRAL ENGINE"}
          </span>

          <div className="flex flex-wrap items-baseline gap-4 mb-4">
            <span className="vx-mono text-[44px] md:text-[56px] font-semibold tracking-[-0.04em] leading-none text-[#F4F4F5]">
              {isBrand ? "$0" : "10%"}
            </span>
            <h3 className="text-[24px] md:text-[28px] font-semibold text-[#F4F4F5] tracking-[-0.025em] leading-tight">
              {isBrand
                ? "Start your own hosting brand"
                : "lifetime referral commission"}
            </h3>
          </div>

          <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed max-w-[520px] mb-6">
            {isBrand
              ? "Sell bare-metal Ryzen 9 5950X KVM servers under your own brand with $0 upfront deposit, up to 30% custom markup, automated Proxmox provisioning, and a zero-login client mini panel."
              : "Refer other hosting brands or Discord communities to Vertex. Earn 10% of their generated profits for life—paid directly from Vertex margin so referred partners keep 100% of their payout."}
          </p>

          <div className="vx-mono text-[11.5px] uppercase tracking-[0.08em] text-[#E4E4E7] border-t border-[rgba(255,255,255,0.08)] pt-4 mb-7">
            $10 MIN PAYOUT · USDT / SOL / BTC / LTC / ETH · NOWPAYMENTS &amp; MAXELPAY
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openSalesModal("reseller")}
            className="btn-primary"
          >
            {isBrand ? "Launch for $0 upfront" : "Claim referral code"}
            <ArrowRight className="w-4 h-4" />
          </button>
          {isBrand ? (
            <Link href="/vertex/resellers" className="btn-secondary">
              Reseller specs
              <ArrowRight className="w-4 h-4 text-[#A1A1AA]" />
            </Link>
          ) : (
            <span className="vx-mono text-[11.5px] text-[#71717A]">
              AUTOMATED ON-CHAIN SETTLEMENT
            </span>
          )}
        </div>
      </div>

      {/* Right: Bare-Metal Resource & Margin Estimator */}
      <div className={`bg-[#0B0B0D] ${compact ? "p-6 md:p-8" : "p-6 md:p-10"} flex flex-col justify-between space-y-6`}>
        <div className="flex items-center justify-between pb-3.5 border-b border-[rgba(255,255,255,0.08)]">
          <span className="vx-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
            {isBrand ? "RESOURCE MARGIN ESTIMATOR" : "COMMISSION ESTIMATOR"}
          </span>
          <span className="vx-mono text-[11px] text-[#E4E4E7]">
            {isBrand ? "$0 DEPOSIT · BASE $26/MO" : "10% LIFETIME"}
          </span>
        </div>

        {isBrand ? (
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <span className="text-[#A1A1AA]">Active KVM instances</span>
                <span className="vx-mono text-[#F4F4F5] font-medium">
                  {activeClients} servers
                </span>
              </div>
              <input
                type="range"
                min={cfg.brand.minClients}
                max={cfg.brand.maxClients}
                step={cfg.brand.clientStep}
                value={activeClients}
                onChange={(e) => setActiveClients(Number(e.target.value))}
                className="vx-range"
                aria-label="Active KVM instances"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <span className="text-[#A1A1AA]">Custom markup (Zero Cost)</span>
                <span className="vx-mono text-[#F4F4F5] font-medium">
                  {markupPct}%
                </span>
              </div>
              <input
                type="range"
                min={cfg.brand.minMarkupPct}
                max={cfg.brand.maxMarkupPct}
                step={cfg.brand.markupStep}
                value={markupPct}
                onChange={(e) => setMarkupPct(Number(e.target.value))}
                className="vx-range"
                aria-label="Custom markup percentage"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <span className="text-[#A1A1AA]">Referred resellers</span>
                <span className="vx-mono text-[#F4F4F5] font-medium">
                  {referredPartners} brands
                </span>
              </div>
              <input
                type="range"
                min={cfg.commission.minPartners}
                max={cfg.commission.maxPartners}
                value={referredPartners}
                onChange={(e) => setReferredPartners(Number(e.target.value))}
                className="vx-range"
                aria-label="Number of referred resellers"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <span className="text-[#A1A1AA]">Avg. monthly profit per partner</span>
                <span className="vx-mono text-[#F4F4F5] font-medium">
                  ${avgMonthlyProfit.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={cfg.commission.minProfitUsd}
                max={cfg.commission.maxProfitUsd}
                step={cfg.commission.profitStepUsd}
                value={avgMonthlyProfit}
                onChange={(e) => setAvgMonthlyProfit(Number(e.target.value))}
                className="vx-range"
                aria-label="Average monthly profit per reseller"
              />
            </div>
          </div>
        )}

        {/* Flush 1px-Divided Output Readout */}
        <div className="grid grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)]">
          <div className="bg-[#060607] p-4">
            <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1">
              {isBrand ? "MONTHLY MARGIN" : "MONTHLY PAYOUT"}
            </div>
            <div className="vx-mono text-[26px] font-semibold text-[#F4F4F5] leading-none">
              $<NumberFlow value={isBrand ? monthlyBrandProfit : monthlyCommission} />
            </div>
          </div>
          <div className="bg-[#060607] p-4">
            <div className="vx-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A] mb-1">
              ANNUALIZED
            </div>
            <div className="vx-mono text-[26px] font-semibold text-[#E4E4E7] leading-none">
              $<NumberFlow value={isBrand ? yearlyBrandProfit : yearlyCommission} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
