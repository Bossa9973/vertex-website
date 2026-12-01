"use client";

import {
  BoltIcon,
  CheckIcon,
  CircleStackIcon,
  CpuChipIcon,
  GlobeAltIcon,
  ServerIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import NumberFlow from "@number-flow/react";
import { ArrowRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn } from "@/lib/utils";
import {
  FALLBACK_PAID_PLANS,
  FREE_BOLTS_PLANS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";
import { BoltMark } from "@/components/vertex-logo";

type PricingMode = "free" | "paid";

interface CardTier {
  id: string;
  badge: string;
  price: number;
  pricePrefix?: string;
  priceUnit: string;
  subtitle: string;
  featured: boolean;
  ctaLabel: string;
  ctaHref: string;
  specs: { icon: typeof CpuChipIcon; label: string; value: string }[];
}

function gb(ramMb: number) {
  return `${Math.round(ramMb / 1024)} GB`;
}

export function VertexPricingSection() {
  const [mode, setMode] = useState<PricingMode>("free");
  const { data } = useVertexCatalog();

  const cards = useMemo<CardTier[]>(() => {
    const allFree = data.platform_plans.length > 0 ? data.platform_plans : FREE_BOLTS_PLANS;
    const allPaid = data.paid_plans.length > 0 ? data.paid_plans : FALLBACK_PAID_PLANS;

    if (mode === "free") {
      const nano = allFree.find((p) => p.name.toLowerCase().includes("nano")) ?? allFree[0];
      const medium =
        allFree.find((p) => p.popular || p.name.toLowerCase().includes("medium")) ??
        allFree[Math.floor(allFree.length / 2)];
      const ent =
        allFree.find((p) => p.name.toLowerCase().includes("enterprise")) ??
        allFree[allFree.length - 1];

      return [
        {
          id: "nano",
          badge: "Nano",
          price: nano.bolts,
          priceUnit: "BOLTs / 30d",
          subtitle: "Best for bots & small apps",
          featured: false,
          ctaLabel: "Set up free",
          ctaHref: VERTEX_LINKS.panelRegister,
          specs: [
            { icon: CpuChipIcon, label: "CPU", value: `${nano.cpu} vCPU Ryzen 9` },
            { icon: ServerIcon, label: "RAM", value: `${gb(nano.ram_mb)} DDR4 ECC` },
            { icon: CircleStackIcon, label: "Disk", value: `${nano.disk_gb} GB NVMe Gen4` },
            { icon: BoltIcon, label: "Unlock", value: `${nano.invites} Discord invites` },
            { icon: GlobeAltIcon, label: "Access", value: "Cloudflare Tunnel + SSH" },
          ],
        },
        {
          id: "medium",
          badge: "Medium",
          price: medium.bolts,
          priceUnit: "BOLTs / 30d",
          subtitle: "Most popular free plan",
          featured: true,
          ctaLabel: "Deploy Medium",
          ctaHref: VERTEX_LINKS.panelRegister,
          specs: [
            { icon: CpuChipIcon, label: "CPU", value: `${medium.cpu} vCPU Ryzen 9` },
            { icon: ServerIcon, label: "RAM", value: `${gb(medium.ram_mb)} DDR4 ECC` },
            { icon: CircleStackIcon, label: "Disk", value: `${medium.disk_gb} GB NVMe Gen4` },
            { icon: BoltIcon, label: "Unlock", value: "1× Boost or 15 invites" },
            { icon: GlobeAltIcon, label: "1-Click", value: "Pterodactyl + Wings ready" },
          ],
        },
        {
          id: "enterprise",
          badge: "Enterprise",
          price: ent.bolts,
          priceUnit: "BOLTs / 30d",
          subtitle: "Maximum free compute",
          featured: false,
          ctaLabel: "Set up free",
          ctaHref: VERTEX_LINKS.panelRegister,
          specs: [
            { icon: CpuChipIcon, label: "CPU", value: `${ent.cpu} vCPU Ryzen 9` },
            { icon: ServerIcon, label: "RAM", value: `${gb(ent.ram_mb)} DDR4 ECC` },
            { icon: CircleStackIcon, label: "Disk", value: `${ent.disk_gb} GB NVMe Gen4` },
            { icon: BoltIcon, label: "Unlock", value: `${ent.invites} Discord invites` },
            { icon: ShieldCheckIcon, label: "Apps", value: "Incus Bot + VMGuard ready" },
          ],
        },
      ];
    }

    const starter = allPaid[0];
    const pro = allPaid[1] ?? allPaid[0];
    const ultra = allPaid[allPaid.length - 1] ?? allPaid[0];

    return [
      {
        id: "starter",
        badge: "Starter",
        price: starter.price_usd,
        pricePrefix: "$",
        priceUnit: "/MO",
        subtitle: "Dedicated IPv4 entry tier",
        featured: false,
        ctaLabel: "Order Starter",
        ctaHref: VERTEX_LINKS.discord,
        specs: [
          { icon: CpuChipIcon, label: "CPU", value: `${starter.cpu} vCPU Ryzen 9` },
          { icon: ServerIcon, label: "RAM", value: `${gb(starter.ram_mb)} DDR4 ECC` },
          { icon: CircleStackIcon, label: "Disk", value: `${starter.disk_gb} GB NVMe Gen4` },
          { icon: GlobeAltIcon, label: "Network", value: "Dedicated Public IPv4" },
          { icon: ShieldCheckIcon, label: "Checks", value: "Zero 72h renewals" },
        ],
      },
      {
        id: "pro",
        badge: "Pro",
        price: pro.price_usd,
        pricePrefix: "$",
        priceUnit: "/MO",
        subtitle: "Most popular dedicated plan",
        featured: true,
        ctaLabel: "Order Pro",
        ctaHref: VERTEX_LINKS.discord,
        specs: [
          { icon: CpuChipIcon, label: "CPU", value: `${pro.cpu} vCPU Ryzen 9` },
          { icon: ServerIcon, label: "RAM", value: `${gb(pro.ram_mb)} DDR4 ECC` },
          { icon: CircleStackIcon, label: "Disk", value: `${pro.disk_gb} GB NVMe Gen4` },
          { icon: GlobeAltIcon, label: "Network", value: "Dedicated IPv4 · All Ports" },
          { icon: ShieldCheckIcon, label: "OS", value: "Linux + Windows ISOs" },
        ],
      },
      {
        id: "ultra",
        badge: "Ultra",
        price: ultra.price_usd,
        pricePrefix: "$",
        priceUnit: "/MO",
        subtitle: "Heavy clusters & reselling",
        featured: false,
        ctaLabel: "Order Ultra",
        ctaHref: VERTEX_LINKS.discord,
        specs: [
          { icon: CpuChipIcon, label: "CPU", value: `${ultra.cpu} vCPU Ryzen 9` },
          { icon: ServerIcon, label: "RAM", value: `${gb(ultra.ram_mb)} DDR4 ECC` },
          { icon: CircleStackIcon, label: "Disk", value: `${ultra.disk_gb} GB NVMe Gen4` },
          { icon: GlobeAltIcon, label: "Network", value: "Dedicated IPv4 · Priority" },
          { icon: ShieldCheckIcon, label: "Payment", value: "USDT · SOL · BTC · LTC · ETH" },
        ],
      },
    ];
  }, [data.paid_plans, data.platform_plans, mode]);

  return (
    <section
      id="pricing"
      data-hd-tone="dark"
      className="relative py-20 sm:py-28"
      aria-labelledby="pricing-heading"
    >
      <div className="container-page">
        {/* Heading + Clean Toggle */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="pricing-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.15]"
          >
            Simple pricing
            <br />
            <span className="vh-text-accent">For builders of all sizes</span>
          </h2>

          <div className="mt-9 inline-flex items-center gap-2 rounded-[18px] p-1.5 vh-glass">
            <button
              type="button"
              onClick={() => setMode("free")}
              aria-pressed={mode === "free"}
              className={cn(
                "cursor-pointer rounded-[13px] px-6 py-2.5 text-sm font-bold transition-all",
                mode === "free"
                  ? "vh-btn-primary text-white"
                  : "text-white/70 hover:text-white",
              )}
            >
              Free (BOLTs)
            </button>
            <button
              type="button"
              onClick={() => setMode("paid")}
              aria-pressed={mode === "paid"}
              className={cn(
                "cursor-pointer rounded-[13px] px-6 py-2.5 text-sm font-bold transition-all",
                mode === "paid"
                  ? "vh-btn-primary text-white"
                  : "text-white/70 hover:text-white",
              )}
            >
              Paid (Dedicated IPv4)
            </button>
          </div>
        </div>

        {/* HidenCloud 1:1 3-Card Connected Glass Layout (Cobalt Blue, Zero Rainbow Dots) */}
        <div className="mt-16 flex flex-col items-stretch gap-8 lg:flex-row lg:gap-0">
          {cards.map((card, idx) => {
            const isLeft = idx === 0;
            const isRight = idx === 2;
            const IconTop = card.featured ? BoltIcon : isLeft ? ServerIcon : CpuChipIcon;

            return (
              <article
                key={card.id}
                className={cn(
                  "flex flex-1 flex-col vh-rounded",
                  card.featured
                    ? "vh-glass-featured z-10"
                    : cn(
                        "vh-glass-card lg:my-9",
                        isLeft && "lg:rounded-tr-none lg:rounded-br-none",
                        isRight && "lg:rounded-tl-none lg:rounded-bl-none lg:border-l-0",
                      ),
                )}
              >
                {/* Floating Top Icon + Price */}
                <div className="flex flex-col items-center gap-5 px-6 -translate-y-7">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-blue-300/25 bg-[#0b0d16]">
                    <IconTop className="h-7 w-7 text-blue-400" />
                  </div>

                  <span className="rounded-full border border-blue-400/35 bg-blue-500/10 px-6 py-1 text-xs font-bold uppercase tracking-widest text-blue-300">
                    {card.badge}
                  </span>

                  <div className="flex items-baseline gap-1.5 text-white">
                    {mode === "free" && (
                      <BoltMark className="h-6 w-6 self-center text-amber-400" />
                    )}
                    <span className="text-5xl font-extrabold tracking-tight tabular-nums">
                      {card.pricePrefix ?? ""}
                      <NumberFlow value={card.price} />
                    </span>
                    <span className="text-sm font-medium text-white/65">
                      {card.priceUnit}
                    </span>
                  </div>

                  <p className="text-base font-medium text-white/85">{card.subtitle}</p>
                </div>

                {/* Spec List + CTA */}
                <div
                  className={cn(
                    "flex flex-1 flex-col border-t border-blue-200/15 bg-white/[0.02] p-8 sm:p-9 vh-rounded",
                    !card.featured && isLeft && "lg:rounded-tr-none lg:rounded-br-none",
                    !card.featured && isRight && "lg:rounded-tl-none lg:rounded-bl-none",
                  )}
                >
                  <ul className="flex flex-col gap-4 text-sm">
                    {card.specs.map((spec) => {
                      const SpecIcon = spec.icon;
                      return (
                        <li key={spec.label} className="flex items-center gap-4">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-200/20 bg-white/[0.03] text-blue-300">
                            <SpecIcon className="h-4 w-4" />
                          </span>
                          <span className="text-white/70">
                            {spec.label}:{" "}
                            <strong className="font-semibold text-white">
                              {spec.value}
                            </strong>
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-auto pt-8">
                    <a
                      href={card.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "w-full py-3.5 text-center text-sm uppercase tracking-wide",
                        card.featured ? "vh-btn-white" : "vh-btn-primary",
                      )}
                    >
                      {card.ctaLabel}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/plans"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300"
          >
            <span>See all 10 Free tiers (13 GB – 96 GB) &amp; 4 Paid plans</span>
            <ArrowRight size={15} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        {/* Clean 2-Column Free vs. Paid Comparison Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="vh-glass vh-rounded p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
              Free (BOLTs)
            </p>
            <h3 className="mt-2 text-xl font-bold text-white">
              Zero cost, community-powered
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Ideal for hobby projects, bots, Pterodactyl panels, and dev servers.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/80">
              {[
                "13 GB – 96 GB DDR4 ECC RAM across 10 tiers (1k–8k BOLTs / 30d)",
                "Zero-IPv4 NAT via Cloudflare Tunnel, ssh.vertexnodes.top & noVNC",
                "Quick 72-hour activity check (1 Shrinkme.io + Turnstile link)",
                "Linux KVM templates · Up to 2 active VMs per account",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="vh-glass vh-rounded p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
              Paid (Dedicated IPv4)
            </p>
            <h3 className="mt-2 text-xl font-bold text-white">
              Unrestricted public IPv4 in crypto
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Ideal for public game servers, production apps, and zero-hassle uptime.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/80">
              {[
                "Dedicated public IPv4 address with full TCP/UDP port control",
                "Completely exempt from 72-hour activity checks & ad links",
                "Linux + Windows custom ISOs & priority Ryzen 9 5950X placement",
                "From $14/mo — settled in USDT, SOL, BTC, LTC, or ETH",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
