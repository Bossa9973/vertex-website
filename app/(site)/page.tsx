import type { Metadata } from "next";
import { FaqAndCtaSection } from "@/components/landing/faq-and-cta-section";
import { FreeVsPaidSection } from "@/components/landing/free-vs-paid-section";
import { HeroSection } from "@/components/landing/hero-section";
import { PanelConsoleSection } from "@/components/landing/panel-console-section";
import { TierSelectorSection } from "@/components/landing/tier-selector-section";
import {
  FALLBACK_PAID_PLANS,
  HARDWARE_SPECS,
  VERTEX_LINKS,
} from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: {
    absolute: "Vertex Nodes | Bare-Metal Ryzen 9 5950X KVM VPS Hosting",
  },
  description:
    "Deploy 13 GB to 96 GB DDR4 ECC Proxmox KVM servers on AMD Ryzen 9 5950X nodes in Frankfurt, New York, and Singapore. Free via Discord BOLTs or paid dedicated IPv4 from $14/mo.",
  alternates: {
    canonical: "/",
  },
};

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: `${VERTEX_LINKS.brandName} Bare Metal Ryzen 9 KVM VPS Hosting`,
  serviceType: "Virtual Private Server Hosting",
  description:
    "Proxmox VE KVM virtual servers running on bare metal AMD Ryzen 9 5950X nodes with 13 GB to 96 GB DDR4 ECC memory, earned free with Discord BOLTs or deployed with dedicated public IPv4 in crypto.",
  url: VERTEX_LINKS.site,
  provider: {
    "@type": "Organization",
    name: VERTEX_LINKS.brandName,
    url: VERTEX_LINKS.site,
  },
  areaServed: ["Frankfurt", "New York", "Singapore"],
  category: HARDWARE_SPECS.hypervisor,
  offers: [
    {
      "@type": "Offer",
      name: "Free BOLTs KVM VPS",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: VERTEX_LINKS.panelRegister,
    },
    {
      "@type": "Offer",
      name: "Paid Dedicated IPv4 KVM VPS",
      price: String(FALLBACK_PAID_PLANS[0]?.price_usd ?? 14),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${VERTEX_LINKS.site}/plans`,
    },
  ],
};

export default function HomePage() {
  return (
    <div className="bg-[#06070a] text-[#f8fafc]">
      <HeroSection />
      <PanelConsoleSection />
      <TierSelectorSection />
      <FreeVsPaidSection />
      <FaqAndCtaSection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SERVICE_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
