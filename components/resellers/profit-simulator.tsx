"use client";

import {
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Coins,
  Layers,
  Percent,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import { cn, formatRamGb } from "@/lib/utils";
import {
  FALLBACK_PAID_PLANS,
  RESELLER_PROGRAM,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

type ResellerModel = "zero-cost" | "own-inventory";

const MIN_MARKUP_PCT = 5;
const MAX_ZERO_COST_MARKUP_PCT = 30;

function formatUsd(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function ProfitSimulator() {
  const [model, setModel] = useState<ResellerModel>("zero-cost");
  const [selectedPlanId, setSelectedPlanId] = useState<number>(
    FALLBACK_PAID_PLANS[1]?.id ?? 102,
  );
  const [zeroCostMarkupPct, setZeroCostMarkupPct] = useState<number>(25);
  const [customRetailUsd, setCustomRetailUsd] = useState<number>(39);
  const [activeClients, setActiveClients] = useState<number>(25);
  const [referredResellers, setReferredResellers] = useState<number>(3);

  const selectedPlan = useMemo(
    () =>
      FALLBACK_PAID_PLANS.find((plan) => plan.id === selectedPlanId) ??
      FALLBACK_PAID_PLANS[0],
    [selectedPlanId],
  );

  const handlePlanChange = (planId: number) => {
    setSelectedPlanId(planId);
    const nextPlan = FALLBACK_PAID_PLANS.find((p) => p.id === planId);
    if (nextPlan) {
      setCustomRetailUsd(Math.round(nextPlan.price_usd * 1.45));
    }
  };

  const clampedMarkup = Math.min(
    MAX_ZERO_COST_MARKUP_PCT,
    Math.max(MIN_MARKUP_PCT, zeroCostMarkupPct),
  );

  const basePriceUsd = selectedPlan.price_usd;
  const minOwnPrice = Math.max(5, Math.round(basePriceUsd * 0.5));
  const maxOwnPrice = Math.max(150, Math.round(basePriceUsd * 3));
  const safeCustomPrice = Math.min(
    maxOwnPrice,
    Math.max(minOwnPrice, customRetailUsd),
  );

  const retailPricePerClient =
    model === "zero-cost"
      ? basePriceUsd * (1 + clampedMarkup / 100)
      : safeCustomPrice;

  const creditPerClient =
    model === "zero-cost"
      ? retailPricePerClient - basePriceUsd
      : safeCustomPrice;

  const directMonthlyCredit = creditPerClient * activeClients;
  const grossMonthlyVolume = retailPricePerClient * activeClients;

  // Estimate each referred reseller's average monthly profit at ~60% of a typical active portfolio
  // (or directly scaled to a conservative $120/mo baseline profit per active referred partner)
  const avgReferredPartnerProfit = Math.max(
    80,
    Math.round(directMonthlyCredit * 0.6),
  );
  const referralBonusMonthly =
    referredResellers *
    avgReferredPartnerProfit *
    (RESELLER_PROGRAM.referralCommissionPct / 100);

  const totalMonthlyPayout = directMonthlyCredit + referralBonusMonthly;
  const withdrawReady = totalMonthlyPayout >= RESELLER_PROGRAM.minWithdrawUsd;
  const withdrawProgressPct = Math.min(
    100,
    Math.round((totalMonthlyPayout / RESELLER_PROGRAM.minWithdrawUsd) * 100),
  );

  return (
    <section
      id="simulator"
      aria-labelledby="simulator-heading"
      className="plate-card relative overflow-hidden p-6 sm:p-8 lg:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--v-glow-primary) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex flex-col gap-6 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-capsule border border-line bg-surface px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-accent uppercase">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Reseller Calculator</span>
          </div>
          <h2
            id="simulator-heading"
            className="text-2xl font-semibold tracking-[-0.03em] text-text sm:text-3xl"
          >
            Profit &amp; Referral Payout Simulator
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            Model your monthly crypto balance across Zero-Cost (strictly capped at 30% markup) or Own-Inventory (100% revenue credit, custom retail pricing), plus 10% referral commission.
          </p>
        </div>

        {/* Model Switcher */}
        <div
          role="tablist"
          aria-label="Reseller business model"
          className="inline-flex shrink-0 rounded-capsule border border-line bg-surface p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={model === "zero-cost"}
            onClick={() => setModel("zero-cost")}
            className={cn(
              "cursor-pointer rounded-capsule px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
              model === "zero-cost"
                ? "bg-accent text-accent-contrast shadow-[0_0_20px_-6px_var(--v-glow-primary)]"
                : "text-muted hover:text-text",
            )}
          >
            Zero-Cost ($0 Upfront)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={model === "own-inventory"}
            onClick={() => setModel("own-inventory")}
            className={cn(
              "cursor-pointer rounded-capsule px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
              model === "own-inventory"
                ? "bg-accent text-accent-contrast shadow-[0_0_20px_-6px_var(--v-glow-primary)]"
                : "text-muted hover:text-text",
            )}
          >
            Own-Inventory (100%)
          </button>
        </div>
      </div>

      <div className="relative mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-6 lg:col-span-7">
          {/* Plan Tier Picker */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-medium text-text">
                <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Reference Plan Tier</span>
              </label>
              <span className="font-mono text-xs text-muted">
                Wholesale base: {formatUsd(basePriceUsd)}/mo
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {FALLBACK_PAID_PLANS.map((plan) => {
                const active = plan.id === selectedPlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => handlePlanChange(plan.id)}
                    className={cn(
                      "cursor-pointer rounded-control border p-3 text-left transition-all",
                      active
                        ? "border-accent bg-accent/10 shadow-[inset_0_0_0_1px_var(--v-accent)]"
                        : "border-line bg-surface/60 hover:border-line-strong hover:bg-surface",
                    )}
                  >
                    <p className="truncate text-xs font-semibold text-text">
                      {plan.name.replace("Dedicated KVM ", "")}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {plan.cpu} vCPU · {formatRamGb(plan.ram_mb)}
                    </p>
                    <p className="mt-1.5 font-mono text-xs font-semibold text-accent">
                      {formatUsd(plan.price_usd)} base
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Markup or Custom Price Control */}
          {model === "zero-cost" ? (
            <div className="rounded-card border border-line bg-surface/60 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="sim-markup"
                  className="flex items-center gap-2 text-sm font-medium text-text"
                >
                  <Percent className="h-4 w-4 text-bolts" aria-hidden="true" />
                  <span>Zero-Cost Markup</span>
                </label>
                <div className="flex items-center gap-2">
                  <span className="rounded-capsule bg-bolts-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-bolts">
                    {clampedMarkup}% markup
                  </span>
                  <span className="font-mono text-xs text-muted">
                    Retail: {formatUsd(retailPricePerClient)}/mo
                  </span>
                </div>
              </div>
              <input
                id="sim-markup"
                type="range"
                min={MIN_MARKUP_PCT}
                max={MAX_ZERO_COST_MARKUP_PCT}
                step={1}
                value={clampedMarkup}
                onChange={(e) => setZeroCostMarkupPct(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-capsule bg-raised accent-accent"
              />
              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-faint">
                <span>5% min</span>
                <span>15% balanced</span>
                <span className="text-bolts">30% strict platform cap</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Vertex deducts the {formatUsd(basePriceUsd)} wholesale base upon checkout and credits your{" "}
                <span className="font-mono text-text">
                  +{formatUsd(creditPerClient)}
                </span>{" "}
                markup directly to your crypto balance.
              </p>
            </div>
          ) : (
            <div className="rounded-card border border-line bg-surface/60 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="sim-custom-price"
                  className="flex items-center gap-2 text-sm font-medium text-text"
                >
                  <Coins className="h-4 w-4 text-success" aria-hidden="true" />
                  <span>Custom Retail Price (No Cap)</span>
                </label>
                <div className="flex items-center gap-2">
                  <span className="rounded-capsule bg-success-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-success">
                    100% credited
                  </span>
                  <span className="font-mono text-sm font-semibold text-text">
                    {formatUsd(safeCustomPrice)}/mo
                  </span>
                </div>
              </div>
              <input
                id="sim-custom-price"
                type="range"
                min={minOwnPrice}
                max={maxOwnPrice}
                step={1}
                value={safeCustomPrice}
                onChange={(e) => setCustomRetailUsd(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-capsule bg-raised accent-accent"
              />
              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-faint">
                <span>{formatUsd(minOwnPrice)}</span>
                <span>Unlimited arbitrary pricing</span>
                <span>{formatUsd(maxOwnPrice)}+</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                On Own-Inventory, you bring prepaid/allocated wholesale node capacity and receive{" "}
                <span className="font-semibold text-text">100% of every checkout</span>{" "}
                ({formatUsd(safeCustomPrice)}/client) straight to your crypto balance.
              </p>
            </div>
          )}

          {/* Active Clients & Referred Resellers */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-card border border-line bg-surface/60 p-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="sim-clients"
                  className="flex items-center gap-1.5 text-sm font-medium text-text"
                >
                  <Users className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Active Clients</span>
                </label>
                <span className="font-mono text-sm font-semibold tabular-nums text-text">
                  {activeClients}
                </span>
              </div>
              <input
                id="sim-clients"
                type="range"
                min={1}
                max={200}
                step={1}
                value={activeClients}
                onChange={(e) => setActiveClients(Number(e.target.value))}
                className="mt-3.5 h-2 w-full cursor-pointer appearance-none rounded-capsule bg-raised accent-accent"
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-faint">
                <span>1 VM</span>
                <span>100 VMs</span>
                <span>200 VMs</span>
              </div>
            </div>

            <div className="rounded-card border border-line bg-surface/60 p-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="sim-referrals"
                  className="flex items-center gap-1.5 text-sm font-medium text-text"
                >
                  <TrendingUp className="h-4 w-4 text-bolts" aria-hidden="true" />
                  <span>Referred Resellers</span>
                </label>
                <span className="font-mono text-sm font-semibold tabular-nums text-bolts">
                  {referredResellers}
                </span>
              </div>
              <input
                id="sim-referrals"
                type="range"
                min={0}
                max={30}
                step={1}
                value={referredResellers}
                onChange={(e) => setReferredResellers(Number(e.target.value))}
                className="mt-3.5 h-2 w-full cursor-pointer appearance-none rounded-capsule bg-raised accent-accent"
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-faint">
                <span>0</span>
                <span>10% of their profits</span>
                <span>30</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Output Column */}
        <div className="flex flex-col justify-between rounded-card border border-line-strong bg-surface p-5 sm:p-6 lg:col-span-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-faint uppercase">
                  Estimated Monthly Payout
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums text-text sm:text-4xl">
                  {formatUsd(totalMonthlyPayout)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-capsule bg-success-soft px-3 py-1 font-mono text-xs font-semibold text-success">
                <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Crypto</span>
              </span>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-muted">
                  {model === "zero-cost"
                    ? "Net Markup Profit / Client"
                    : "Crypto Credit / Client"}
                </dt>
                <dd className="font-mono font-semibold tabular-nums text-text">
                  {formatUsd(creditPerClient)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">
                  Direct Monthly ({activeClients} active{" "}
                  {activeClients === 1 ? "client" : "clients"})
                </dt>
                <dd className="font-mono font-semibold tabular-nums text-text">
                  {formatUsd(directMonthlyCredit)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">
                  10% Referral Bonus ({referredResellers} partner
                  {referredResellers === 1 ? "" : "s"})
                </dt>
                <dd className="font-mono font-semibold tabular-nums text-bolts">
                  +{formatUsd(referralBonusMonthly)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-line pt-3">
                <dt className="text-muted">Gross Checkout Volume</dt>
                <dd className="font-mono text-xs tabular-nums text-muted">
                  {formatUsd(grossMonthlyVolume)}/mo
                </dd>
              </div>
            </dl>

            {/* Withdrawal Threshold Readiness */}
            <div className="rounded-control border border-line bg-plate p-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-text">
                  {withdrawReady ? (
                    <CheckCircle2
                      className="h-4 w-4 text-success"
                      aria-hidden="true"
                    />
                  ) : (
                    <ShieldCheck
                      className="h-4 w-4 text-bolts"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {withdrawReady
                      ? "Ready for Instant Crypto Withdrawal"
                      : "Below $10 USD Minimum Threshold"}
                  </span>
                </span>
                <span
                  className={cn(
                    "font-mono font-semibold tabular-nums",
                    withdrawReady ? "text-success" : "text-bolts",
                  )}
                >
                  {withdrawProgressPct}%
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-capsule bg-raised">
                <div
                  className={cn(
                    "h-full rounded-capsule transition-all duration-300",
                    withdrawReady ? "bg-success" : "bg-bolts",
                  )}
                  style={{ width: `${withdrawProgressPct}%` }}
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {RESELLER_PROGRAM.supportedCoins.map((coin) => (
                  <span
                    key={coin.symbol}
                    className="rounded-inset border border-line bg-surface px-2 py-0.5 font-mono text-[10.5px] text-muted"
                  >
                    {coin.minWithdraw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <a
              href={VERTEX_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-control bg-accent px-5 text-sm font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)] transition-all hover:brightness-110 active:scale-[0.99]"
            >
              <span>Apply for Reseller Access on Discord</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="text-center font-mono text-[11px] text-faint">
              NOWPayments (Primary) · Maxelpay (Fallback) · ~$10 USD min payout
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
