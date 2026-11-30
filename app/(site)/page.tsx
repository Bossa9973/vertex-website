import type { Metadata } from "next";
import { BeastComparisonHero } from "@/components/landing/beast-comparison-hero";
import { HonestModelBand } from "@/components/landing/honest-model-band";
import { HostingClosingCta } from "@/components/landing/hosting-closing-cta";
import { HostingFaq } from "@/components/landing/hosting-faq";
import { PlanMatrixTable } from "@/components/landing/plan-matrix-table";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export const metadata: Metadata = {
  title: {
    absolute: "Vertex Nodes — Bare-Metal AMD Ryzen 9 5950X KVM VPS Hosting",
  },
  description: VERTEX_LINKS.description,
};

export default function HomePage() {
  return (
    <div className="bg-black text-[#f4f5f8]">
      <BeastComparisonHero />
      <HonestModelBand />
      <PlanMatrixTable />
      <HostingFaq />
      <HostingClosingCta />
    </div>
  );
}
