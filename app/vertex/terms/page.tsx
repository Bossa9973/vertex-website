import type { Metadata } from "next";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Vertex Nodes Terms of Service covering Acceptable Use, VMGuard anti-mining enforcement, 72-hour renewal policy, 15-day suspension deletion, and reseller settlement.",
};

const SECTIONS = [
  {
    num: "01",
    title: "Acceptable Use & VMGuard Enforcement",
    body: "Cryptocurrency mining (XMRig, Stratum proxies), outbound DDoS floods, port scanning, phishing, malware distribution, and copyright infringement are strictly prohibited across all Free BOLTs and Paid Dedicated IPv4 servers. VMGuard automatically isolates confirmed abuse workloads.",
  },
  {
    num: "02",
    title: "Free BOLTs Allocation & 72-Hour Activity Checks",
    body: "Free KVM servers require a valid BOLTs balance per 30-day cycle (up to 2 free VMs per user) and completion of a 72-hour Shrinkme + Cloudflare Turnstile verification check. Expired instances enter a 30-minute grace window before suspension.",
  },
  {
    num: "03",
    title: "15-Day Suspended Instance Deletion",
    body: "Suspended Free or unpaid instances remain recoverable for 15 calendar days. After 15 days of continuous suspension, disks and snapshots are permanently purged from Proxmox storage without recovery.",
  },
  {
    num: "04",
    title: "Paid Dedicated IPv4 & Crypto Settlement",
    body: "Paid Dedicated IPv4 servers are exempt from 72-hour checks and ad gates. Invoices are settled in cryptocurrency (BTC, ETH, SOL, USDT, LTC) via Discord sales or automated reseller gateways. Confirmed on-chain crypto payments are non-refundable except in verified prolonged hardware outages.",
  },
  {
    num: "05",
    title: "Reseller Program & Conduct",
    body: "Zero Cost and Own Inventory resellers must uphold Vertex Acceptable Use standards for downstream buyers. Confirmed fraud, abusive chargebacks, or abuse tolerance may result in immediate partner suspension.",
  },
];

export default function VertexV2TermsPage() {
  return (
    <>
      <section className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)]">
        <div className="max-w-[720px]">
          <span className="eyebrow-tag">LEGAL &amp; ACCEPTABLE USE</span>
          <h1 className="vx-heading-hero vx-h1 mb-4">Terms of Service</h1>
          <p className="text-[15.5px] text-[#A1A1AA] leading-relaxed">
            Plain-language terms governing Vertex Nodes KVM hosting, BOLTs
            allocations, Paid Dedicated IPv4, and the Reseller Program.
          </p>
        </div>
      </section>

      <section className="divide-y divide-[rgba(255,255,255,0.08)]">
        {SECTIONS.map((s) => (
          <div key={s.title} className="p-6 md:p-10 bg-[#060607]">
            <div className="vx-mono text-[11px] text-[#71717A] mb-2">
              CLAUSE {s.num}
            </div>
            <h2 className="text-[18px] font-semibold text-[#F4F4F5] mb-2.5">
              {s.title}
            </h2>
            <p className="text-[14.5px] text-[#A1A1AA] leading-relaxed max-w-[760px]">
              {s.body}
            </p>
          </div>
        ))}
        <div className="p-6 md:px-10 bg-[#0B0B0D] text-[13px] text-[#A1A1AA]">
          Questions? Contact{" "}
          <a
            href={`mailto:${VERTEX_LINKS.supportEmail}`}
            className="text-[#F4F4F5] hover:underline"
          >
            {VERTEX_LINKS.supportEmail}
          </a>
        </div>
      </section>
    </>
  );
}
