import type { Metadata } from "next";
import { BeastComparisonHero } from "@/components/landing/beast-comparison-hero";
import { HonestModelBand } from "@/components/landing/honest-model-band";
import { HostingClosingCta } from "@/components/landing/hosting-closing-cta";
import { HostingFaq } from "@/components/landing/hosting-faq";
import { HowItWorksBand } from "@/components/landing/how-it-works-band";
import { OutcomeBenefitsBand } from "@/components/landing/outcome-benefits-band";
import { PlanMatrixTable } from "@/components/landing/plan-matrix-table";
import { ProblemSolutionBand } from "@/components/landing/problem-solution-band";
import { SocialProofBand } from "@/components/landing/social-proof-band";
import { TaglineRevealBand } from "@/components/landing/tagline-reveal-band";

export const metadata: Metadata = {
  title: {
    absolute: "Vertex Nodes | Free & Crypto Bare Metal Ryzen 9 KVM VPS Hosting",
  },
  description:
    "Deploy 13 GB to 96 GB DDR4 ECC Proxmox KVM servers on AMD Ryzen 9 5950X nodes. Earn free compute with Discord BOLTs or launch dedicated IPv4 VPS tiers from $14 a month.",
};

export default function HomePage() {
  return (
    <div className="bg-black text-[#f4f5f8]">
      <BeastComparisonHero />
      <ProblemSolutionBand />
      <OutcomeBenefitsBand />
      <TaglineRevealBand />
      <HowItWorksBand />
      <HonestModelBand />
      <PlanMatrixTable />
      <SocialProofBand />
      <HostingFaq />
      <HostingClosingCta />
    </div>
  );
}
