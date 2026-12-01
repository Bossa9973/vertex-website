import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { SpotlightSurface } from "@/components/sites/vertex-v2/VertexWebGLPrimitives";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Vertex Nodes Terms of Service covering Acceptable Use, VMGuard anti-mining enforcement, 72-hour renewal policy, 15-day suspension deletion, and reseller settlement.",
};

const SECTIONS = [
  {
    title: "1. Acceptable Use & VMGuard Enforcement",
    body: "Cryptocurrency mining (XMRig, Stratum proxies), outbound DDoS floods, port scanning, phishing, malware distribution, and copyright infringement are strictly prohibited across all Free BOLTs and Paid Dedicated IPv4 servers. VMGuard automatically isolates confirmed abuse workloads.",
  },
  {
    title: "2. Free BOLTs Allocation & 72-Hour Activity Checks",
    body: "Free KVM servers require a valid BOLTs balance per 30-day cycle (up to 2 free VMs per user) and completion of a 72-hour Shrinkme + Cloudflare Turnstile verification check. Expired instances enter a 30-minute grace window before suspension.",
  },
  {
    title: "3. 15-Day Suspended Instance Deletion",
    body: "Suspended Free or unpaid instances remain recoverable for 15 calendar days. After 15 days of continuous suspension, disks and snapshots are permanently purged from Proxmox storage without recovery.",
  },
  {
    title: "4. Paid Dedicated IPv4 & Crypto Settlement",
    body: "Paid Dedicated IPv4 servers are exempt from 72-hour checks and ad gates. Invoices are settled in cryptocurrency (BTC, ETH, SOL, USDT, LTC) via Discord sales or automated reseller gateways. Confirmed on-chain crypto payments are non-refundable except in verified prolonged hardware outages.",
  },
  {
    title: "5. Reseller Program & Conduct",
    body: "Zero Cost and Own Inventory resellers must uphold Vertex Acceptable Use standards for downstream buyers. Confirmed fraud, abusive chargebacks, or abuse tolerance may result in immediate partner suspension.",
  },
];

export default function VertexV2TermsPage() {
  return (
    <>
      <section className="pt-32 md:pt-36 pb-14 border-b border-neutral-900">
        <div className="vx-container-sm text-center">
          <span className="vx-section-tag mb-5">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            Legal &amp; Acceptable Use
          </span>
          <h1 className="vx-heading-hero vx-h1 mb-4">Terms of Service</h1>
          <p className="text-[15.5px] text-neutral-400">
            Plain-language terms governing Vertex Nodes KVM hosting, BOLTs
            allocations, Paid Dedicated IPv4, and the Reseller Program.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="vx-container-sm space-y-5">
          {SECTIONS.map((s) => (
            <SpotlightSurface key={s.title} className="p-6 md:p-7">
              <h2 className="text-[18px] font-semibold text-white mb-2.5">
                {s.title}
              </h2>
              <p className="text-[14.5px] text-neutral-400 leading-relaxed">
                {s.body}
              </p>
            </SpotlightSurface>
          ))}
          <p className="text-[13px] text-neutral-500 pt-4 text-center">
            Questions? Contact{" "}
            <a
              href={`mailto:${VERTEX_LINKS.supportEmail}`}
              className="text-neutral-300 hover:text-white underline"
            >
              {VERTEX_LINKS.supportEmail}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
