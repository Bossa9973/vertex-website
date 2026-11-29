"use client";

import {
  Check,
  Code2,
  Copy,
  CreditCard,
  Globe,
  Monitor,
  Power,
  RefreshCw,
  ShieldCheck,
  Square,
  Store,
  Terminal,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type PreviewTab = "pay-link" | "hosted-store" | "embed-widget" | "mini-panel";

const TABS: readonly {
  id: PreviewTab;
  label: string;
  path: string;
  icon: typeof CreditCard;
  summary: string;
}[] = [
  {
    id: "pay-link",
    label: "Instant Pay Link",
    path: "/pay/{uuid}",
    icon: CreditCard,
    summary:
      "Generate single-use or reusable crypto invoices to drop directly into Discord tickets or client DMs.",
  },
  {
    id: "hosted-store",
    label: "Hosted Storefront",
    path: "/store/{slug}",
    icon: Store,
    summary:
      "Launch a zero-maintenance storefront hosted by Vertex with your brand name, colors, and plan catalog.",
  },
  {
    id: "embed-widget",
    label: "Shadow DOM Widget",
    path: "embed.js",
    icon: Code2,
    summary:
      "Drop a style-isolated Shadow DOM storefront inside any existing WordPress, Webflow, or static site.",
  },
  {
    id: "mini-panel",
    label: "Zero-Login Mini-Panel",
    path: "vertex-mini-panel",
    icon: Monitor,
    summary:
      "Hand buyers a token-authenticated dashboard with power controls, live telemetry, and browser noVNC.",
  },
] as const;

const EMBED_SNIPPET = `<div id="cloud-vps-store"></div>
<script
  src="https://vertexnodes.top/storefront/embed.js"
  data-store="your-brand-slug"
  data-theme="auto"
  async
></script>`;

export function StorefrontPreviews() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("pay-link");
  const [selectedCoin, setSelectedCoin] = useState<string>("USDT");
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [powerState, setPowerState] = useState<"running" | "rebooting" | "stopped">("running");

  const currentTab = TABS.find((tab) => tab.id === activeTab) ?? TABS[0];

  const handleCopyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(EMBED_SNIPPET);
      setCopiedEmbed(true);
      window.setTimeout(() => setCopiedEmbed(false), 1800);
    } catch {
      setCopiedEmbed(false);
    }
  };

  return (
    <section aria-labelledby="storefront-previews-heading" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
            White-Label Delivery Surfaces
          </p>
          <h2
            id="storefront-previews-heading"
            className="text-2xl font-semibold tracking-[-0.03em] text-text sm:text-3xl"
          >
            Four Ways to Sell &amp; Deliver Without Writing Backend Code
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted">
          Every surface connects directly to automated Proxmox VE provisioning and NOWPayments / Maxelpay crypto checkout.
        </p>
      </div>

      {/* Tab Navigation */}
      <div
        role="tablist"
        aria-label="White-label reseller surfaces"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex cursor-pointer flex-col items-start rounded-card border p-4 text-left transition-all",
                active
                  ? "border-accent bg-plate shadow-[0_0_0_1px_var(--v-accent)]"
                  : "border-line bg-plate/60 hover:border-line-strong hover:bg-plate",
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-row border",
                    active
                      ? "border-accent/40 bg-accent/15 text-accent"
                      : "border-line bg-surface text-muted",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="rounded-capsule border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted">
                  {tab.path}
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-text">{tab.label}</p>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                {tab.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Interactive Surface Preview Frame */}
      <div className="plate-card overflow-hidden">
        {/* Browser Chrome Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface/80 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-danger/70" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/70" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/70" aria-hidden="true" />
            <div className="ml-2 flex items-center gap-1.5 rounded-capsule border border-line bg-plate px-3 py-1 font-mono text-[11px] text-muted">
              <Globe className="h-3 w-3 text-accent" aria-hidden="true" />
              <span>
                {activeTab === "pay-link" && "https://vertexnodes.top/pay/9f4c2a1e-8b3d"}
                {activeTab === "hosted-store" && "https://vertexnodes.top/store/nova-compute"}
                {activeTab === "embed-widget" && "https://yourbrand.io/vps-hosting (Shadow DOM)"}
                {activeTab === "mini-panel" && "https://panel.yourbrand.io/vm?token=vmp_live_84k2..."}
              </span>
            </div>
          </div>
          <span className="font-mono text-[11px] text-faint">
            Interactive Preview · {currentTab.label}
          </span>
        </div>

        {/* Tab Body */}
        <div className="p-5 sm:p-7">
          {activeTab === "pay-link" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-capsule bg-success-soft px-3 py-1 font-mono text-[11px] font-semibold text-success">
                  <Zap className="h-3 w-3" aria-hidden="true" />
                  <span>Instant Auto-Provisioning</span>
                </span>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-text">
                  Single-Link Crypto Checkout
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  Create a checkout link from your reseller dashboard for any plan tier. Buyers pay in USDT, SOL, BTC, LTC, or ETH — and Proxmox automatically provisions their 30-day KVM server the moment payment confirms.
                </p>
                <ul className="space-y-2 text-xs text-muted">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    <span>Primary NOWPayments gateway with automatic Maxelpay failover</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    <span>Delivers credentials + zero-login mini-panel token immediately</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-card border border-line-strong bg-surface p-5 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                  <div>
                    <p className="font-mono text-[11px] text-faint uppercase">
                      Invoice #INV-4918 · 30-Day Term
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-text">
                      KVM Pro · 8 vCPU · 32 GB DDR4 · 300 GB NVMe
                    </p>
                  </div>
                  <span className="font-mono text-xl font-bold text-text">$32.50</span>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-medium text-muted">
                    Select payment currency
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["USDT", "SOL", "BTC", "LTC", "ETH"].map((coin) => (
                      <button
                        key={coin}
                        type="button"
                        onClick={() => setSelectedCoin(coin)}
                        className={cn(
                          "cursor-pointer rounded-row border px-3 py-1.5 font-mono text-xs font-semibold transition-colors",
                          selectedCoin === coin
                            ? "border-accent bg-accent text-accent-contrast"
                            : "border-line bg-plate text-muted hover:border-line-strong hover:text-text",
                        )}
                      >
                        {coin}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-col justify-between gap-3 rounded-control border border-line bg-plate p-3.5 sm:flex-row sm:items-center">
                  <div className="space-y-0.5">
                    <p className="font-mono text-[11px] text-faint">
                      Settlement Gateway
                    </p>
                    <p className="font-mono text-xs text-text">
                      NOWPayments ({selectedCoin}) · Auto-deploy on 1 confirmation
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center rounded-capsule bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast">
                    Pay with {selectedCoin}
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "hosted-store" && (
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-3 rounded-card border border-line bg-surface p-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-row bg-accent font-mono text-sm font-bold text-accent-contrast">
                    NC
                  </div>
                  <div>
                    <p className="text-base font-semibold text-text">
                      Nova Compute{" "}
                      <span className="ml-1.5 rounded-capsule border border-line bg-plate px-2 py-0.5 font-mono text-[10px] font-normal text-muted">
                        /store/nova-compute
                      </span>
                    </p>
                    <p className="text-xs text-muted">
                      Ryzen 9 5950X KVM Cloud · Instant Crypto Delivery
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-capsule bg-success-soft px-3 py-1 font-mono text-[11px] font-medium text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  <span>Stock synced live</span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
                  { name: "Starter KVM", specs: "4 vCPU · 16 GB RAM · 150 GB NVMe", price: "$17.50" },
                  { name: "Creator KVM", specs: "8 vCPU · 32 GB RAM · 300 GB NVMe", price: "$32.50", featured: true },
                  { name: "Cluster KVM", specs: "12 vCPU · 64 GB RAM · 500 GB NVMe", price: "$59.00" },
                ].map((tier) => (
                  <div
                    key={tier.name}
                    className={cn(
                      "flex flex-col justify-between rounded-card border p-4",
                      tier.featured
                        ? "border-accent bg-surface shadow-[0_0_0_1px_var(--v-accent)]"
                        : "border-line bg-surface/60",
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-text">{tier.name}</p>
                        {tier.featured && (
                          <span className="rounded-capsule bg-accent/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-muted">
                        {tier.specs}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                      <span className="font-mono text-lg font-bold text-text">
                        {tier.price}
                        <span className="text-xs font-normal text-faint">/mo</span>
                      </span>
                      <span className="rounded-capsule border border-line-strong bg-plate px-3 py-1 text-xs font-semibold text-text">
                        Deploy
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "embed-widget" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs font-semibold text-text">
                    1-Line Shadow DOM Embed
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyEmbed}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-capsule border border-line bg-surface px-3 py-1 font-mono text-[11px] font-medium text-text transition-colors hover:border-line-strong"
                  >
                    {copiedEmbed ? (
                      <>
                        <Check className="h-3 w-3 text-success" aria-hidden="true" />
                        <span className="text-success">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy snippet</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto rounded-card border border-line bg-ink p-4 font-mono text-xs leading-relaxed text-text">
                  <code>{EMBED_SNIPPET}</code>
                </pre>
                <p className="text-xs leading-relaxed text-muted">
                  Encapsulated inside a Shadow DOM root so your site&apos;s CSS never collides with the checkout flow, OS selector, or crypto invoice modal.
                </p>
              </div>

              <div className="rounded-card border border-dashed border-line-strong bg-surface/60 p-5 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-capsule border border-line bg-plate px-2.5 py-0.5 font-mono text-[10.5px] text-accent">
                    #shadow-root (open)
                  </span>
                  <span className="font-mono text-[11px] text-faint">
                    Zero CSS bleed
                  </span>
                </div>
                <div className="mt-4 space-y-3 rounded-control border border-line bg-plate p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-text">
                      Instant KVM Checkout
                    </span>
                    <span className="font-mono text-xs text-success">
                      DE / US / SG in stock
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                    <div className="rounded-inset border border-line bg-surface px-3 py-2 text-muted">
                      OS: Ubuntu 24.04 LTS
                    </div>
                    <div className="rounded-inset border border-line bg-surface px-3 py-2 text-muted">
                      Coin: USDT / SOL / BTC
                    </div>
                  </div>
                  <div className="rounded-control bg-accent py-2 text-center text-xs font-semibold text-accent-contrast">
                    Continue to Crypto Invoice →
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "mini-panel" && (
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-4 rounded-card border border-line bg-surface p-5 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        powerState === "running" && "bg-success",
                        powerState === "rebooting" && "bg-warning",
                        powerState === "stopped" && "bg-danger",
                      )}
                    />
                    <span className="font-mono text-sm font-semibold text-text">
                      vm-client-8841.yourbrand.io
                    </span>
                    <span className="rounded-capsule border border-line bg-plate px-2.5 py-0.5 font-mono text-[10.5px] text-muted uppercase">
                      {powerState}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-faint">
                    Zero-login token session · Ubuntu 24.04 LTS · Dedicated IPv4 · 28 days remaining
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPowerState("running")}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-row border px-3 py-1.5 text-xs font-semibold transition-colors",
                      powerState === "running"
                        ? "border-success/40 bg-success-soft text-success"
                        : "border-line bg-plate text-muted hover:text-text",
                    )}
                  >
                    <Power className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Start</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPowerState("rebooting")}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-row border px-3 py-1.5 text-xs font-semibold transition-colors",
                      powerState === "rebooting"
                        ? "border-warning/40 bg-bolts-soft text-warning"
                        : "border-line bg-plate text-muted hover:text-text",
                    )}
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reboot</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPowerState("stopped")}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-row border px-3 py-1.5 text-xs font-semibold transition-colors",
                      powerState === "stopped"
                        ? "border-danger/40 bg-danger/15 text-danger"
                        : "border-line bg-plate text-muted hover:text-text",
                    )}
                  >
                    <Square className="h-3 w-3" aria-hidden="true" />
                    <span>Stop</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5 rounded-row bg-accent px-3 py-1.5 text-xs font-semibold text-accent-contrast">
                    <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>noVNC Console</span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { label: "CPU (8 × Ryzen 9 5950X)", pct: powerState === "stopped" ? 0 : 18, detail: "1.44 / 8.00 cores" },
                  { label: "DDR4 RAM Allocation", pct: powerState === "stopped" ? 0 : 41, detail: "13.1 / 32.0 GB" },
                  { label: "NVMe Gen4 Storage", pct: 24, detail: "72 / 300 GB" },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-control border border-line bg-surface/60 p-4"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted">{metric.label}</span>
                      <span className="font-mono font-semibold tabular-nums text-text">
                        {metric.pct}%
                      </span>
                    </div>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-capsule bg-raised">
                      <div
                        className="h-full rounded-capsule bg-accent transition-all duration-300"
                        style={{ width: `${metric.pct}%` }}
                      />
                    </div>
                    <p className="mt-2 font-mono text-[11px] text-faint">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
