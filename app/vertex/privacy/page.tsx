import type { Metadata } from "next";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Vertex Nodes Privacy Policy: cookieless marketing site, minimal Discord OAuth and infrastructure metadata, zero third-party ad trackers.",
};

const SECTIONS = [
  {
    num: "01",
    title: "Cookieless Marketing Site",
    body: "The Vertex Nodes marketing website sets zero advertising cookies, zero cross-site tracking pixels, and zero behavioral analytics scripts. Live status and catalog data are fetched from sanitized public JSON endpoints.",
  },
  {
    num: "02",
    title: "Account & Panel Operational Data",
    body: "When you sign in to dash.vertexnodes.top via Discord OAuth, Vertex stores your Discord user ID, username, BOLTs balance, VM metadata, and audit logs strictly necessary to provision KVM servers and prevent multi-account abuse.",
  },
  {
    num: "03",
    title: "Crypto Payment Privacy",
    body: "Paid Dedicated IPv4 and Reseller settlements are processed in cryptocurrency (BTC, ETH, SOL, USDT, LTC) via NOWPayments, Maxelpay, or direct Discord sales tickets. Vertex never stores credit card numbers.",
  },
  {
    num: "04",
    title: "Abuse & Security Logs",
    body: "Proxmox VE hypervisors and VMGuard retain minimal network/resource telemetry strictly to mitigate DDoS attacks, Stratum mining abuse, and unauthorized access attempts.",
  },
  {
    num: "05",
    title: "Data Deletion Requests",
    body: "You may request deletion of your Panel account and associated metadata at any time by opening a Discord support ticket or emailing our support address.",
  },
];

export default function VertexV2PrivacyPage() {
  return (
    <>
      <section className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)]">
        <div className="max-w-[720px]">
          <span className="eyebrow-tag">PRIVACY-FIRST INFRASTRUCTURE</span>
          <h1 className="vx-heading-hero vx-h1 mb-4">Privacy Policy</h1>
          <p className="text-[15.5px] text-[#A1A1AA] leading-relaxed">
            Cookieless marketing pages, crypto-native settlement, and minimal
            operational telemetry.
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
          Privacy inquiries:{" "}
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
