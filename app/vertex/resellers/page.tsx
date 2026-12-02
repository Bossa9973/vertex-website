import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CommissionWebGLBanner } from "@/components/sites/vertex-v2/CommissionWebGLBanner";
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
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-[1px] bg-[rgba(255,255,255,0.08)]">
          <div className="bg-[#060607] p-6 md:p-10 flex flex-col justify-between">
            <div>
              <span className="eyebrow-tag">B2B RESELLER INFRASTRUCTURE</span>
              <h1 className="vx-heading-hero vx-h1 mb-4">
                White-label bare-metal KVM reselling.
              </h1>
              <p className="text-[15.5px] text-[#A1A1AA] leading-relaxed mb-7">
                Sell Vertex Ryzen 9 5950X KVM servers under your own brand with
                automated Proxmox provisioning, NOWPayments &amp; Maxelpay
                crypto checkout, and a zero-login client mini panel.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Apply on Discord
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={VERTEX_LINKS.panelReseller}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Reseller Portal
                  <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-[#0B0B0D] p-6 md:p-10 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(255,255,255,0.08)] mb-5">
              <span className="vx-mono text-[11px] uppercase tracking-[0.1em] text-[#71717A]">
                PARTNER ECONOMICS AT A GLANCE
              </span>
              <span className="vx-mono text-[11px] text-[#E4E4E7]">
                USDT / SOL / BTC
              </span>
            </div>
            <div className="grid grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)]">
              <div className="bg-[#060607] p-4">
                <div className="vx-mono text-[26px] font-semibold text-[#F4F4F5] mb-1">
                  $0
                </div>
                <div className="text-[12px] text-[#A1A1AA]">
                  Upfront on Zero Cost
                </div>
              </div>
              <div className="bg-[#060607] p-4">
                <div className="vx-mono text-[26px] font-semibold text-[#F4F4F5] mb-1">
                  100%
                </div>
                <div className="text-[12px] text-[#A1A1AA]">
                  Revenue on Own Inventory
                </div>
              </div>
              <div className="bg-[#060607] p-4">
                <div className="vx-mono text-[26px] font-semibold text-[#F4F4F5] mb-1">
                  10%
                </div>
                <div className="text-[12px] text-[#A1A1AA]">
                  Lifetime partner referrals
                </div>
              </div>
              <div className="bg-[#060607] p-4">
                <div className="vx-mono text-[26px] font-semibold text-[#F4F4F5] mb-1">
                  $10
                </div>
                <div className="text-[12px] text-[#A1A1AA]">
                  Minimum crypto payout
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Partner Models */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <div className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)]">
          <div className="max-w-[620px]">
            <span className="eyebrow-tag">PARTNER MODELS</span>
            <h2 className="vx-heading-gradient vx-h2 mb-3">
              Zero Cost or Own Inventory.
            </h2>
            <p className="text-[15px] text-[#A1A1AA]">
              Both models include automated Proxmox VE KVM provisioning,
              NOWPayments + Maxelpay settlement, and the zero-login client mini
              panel.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1px] bg-[rgba(255,255,255,0.08)]">
          {RESELLER_PROGRAM.models.map((model, idx) => (
            <div
              key={model.name}
              className="bg-[#060607] p-6 md:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[rgba(255,255,255,0.08)]">
                  <h3 className="text-[20px] font-semibold text-[#F4F4F5]">
                    {model.name}
                  </h3>
                  <span className="vx-mono text-[11px] uppercase tracking-[0.08em] text-[#E4E4E7]">
                    {model.margin}
                  </span>
                </div>
                <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed mb-6">
                  {model.summary}
                </p>
                <ul className="space-y-2.5 list-none p-0 m-0 text-[13.5px] text-[#E4E4E7]">
                  {model.features.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="vx-mono text-[#71717A] select-none">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[rgba(255,255,255,0.08)]">
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    idx === 1
                      ? "btn-primary w-full justify-center"
                      : "btn-secondary w-full justify-center"
                  }
                >
                  Start as {model.name}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Commission Estimator */}
      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <CommissionWebGLBanner />
      </section>

      {/* Platform Automation Highlights */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[rgba(255,255,255,0.08)] border-b border-[rgba(255,255,255,0.08)]">
          <div className="bg-[#060607] p-6 md:p-8">
            <div className="vx-mono text-[11px] text-[#71717A] mb-3">01</div>
            <h3 className="text-[17px] font-semibold text-[#F4F4F5] mb-2">
              Zero-Login Client Mini Panel
            </h3>
            <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed">
              Buyers manage power actions, reinstalls, and browser noVNC through
              a signed token URL—no Vertex account required and zero upstream
              branding leaks.
            </p>
          </div>

          <div className="bg-[#060607] p-6 md:p-8">
            <div className="vx-mono text-[11px] text-[#71717A] mb-3">02</div>
            <h3 className="text-[17px] font-semibold text-[#F4F4F5] mb-2">
              Automated Crypto Settlement
            </h3>
            <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed">
              NOWPayments and Maxelpay verify invoices on-chain, provision KVM
              instances immediately, and credit reseller balances in real time.
            </p>
          </div>

          <div className="bg-[#060607] p-6 md:p-8">
            <div className="vx-mono text-[11px] text-[#71717A] mb-3">03</div>
            <h3 className="text-[17px] font-semibold text-[#F4F4F5] mb-2">
              Dedicated Wholesale Support
            </h3>
            <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed">
              Direct Discord partner channel, white-label storefront support,
              and priority placement on bare-metal AMD Ryzen 9 5950X clusters.
            </p>
          </div>
        </div>

        <div className="p-6 md:px-8 bg-[#0B0B0D] flex flex-wrap items-center justify-between gap-4">
          <span className="text-[14px] text-[#A1A1AA]">
            Want to review hardware tiers before onboarding your brand?
          </span>
          <Link href="/vertex/plans" className="btn-secondary">
            Inspect all 14 KVM plans
            <ArrowRight className="w-4 h-4 text-[#A1A1AA]" />
          </Link>
        </div>
      </section>
    </>
  );
}
