import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { SpotlightSurface } from "@/components/sites/vertex-v2/VertexWebGLPrimitives";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Vertex Nodes Privacy Policy: cookieless marketing site, minimal Discord OAuth and infrastructure metadata, zero third-party ad trackers.",
};

const SECTIONS = [
  {
    title: "1. Cookieless Marketing Site",
    body: "The Vertex Nodes marketing website sets zero advertising cookies, zero cross-site tracking pixels, and zero behavioral analytics scripts. Live status and catalog data are fetched from sanitized public JSON endpoints.",
  },
  {
    title: "2. Account & Panel Operational Data",
    body: "When you sign in to dash.vertexnodes.top via Discord OAuth, Vertex stores your Discord user ID, username, BOLTs balance, VM metadata, and audit logs strictly necessary to provision KVM servers and prevent multi-account abuse.",
  },
  {
    title: "3. Crypto Payment Privacy",
    body: "Paid Dedicated IPv4 and Reseller settlements are processed in cryptocurrency (BTC, ETH, SOL, USDT, LTC) via NOWPayments, Maxelpay, or direct Discord sales tickets. Vertex never stores credit card numbers.",
  },
  {
    title: "4. Abuse & Security Logs",
    body: "Proxmox VE hypervisors and VMGuard retain minimal network/resource telemetry strictly to mitigate DDoS attacks, Stratum mining abuse, and unauthorized access attempts.",
  },
  {
    title: "5. Data Deletion Requests",
    body: "You may request deletion of your Panel account and associated metadata at any time by opening a Discord support ticket or emailing our support address.",
  },
];

export default function VertexV2PrivacyPage() {
  return (
    <>
      <section className="pt-32 md:pt-36 pb-14 border-b border-neutral-900">
        <div className="vx-container-sm text-center">
          <span className="vx-section-tag mb-5">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            Privacy-First Infrastructure
          </span>
          <h1 className="vx-heading-hero vx-h1 mb-4">Privacy Policy</h1>
          <p className="text-[15.5px] text-neutral-400">
            Cookieless marketing pages, crypto-native settlement, and minimal
            operational telemetry.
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
            Privacy inquiries:{" "}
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
