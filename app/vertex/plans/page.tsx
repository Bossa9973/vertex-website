import type { Metadata } from "next";
import { VertexV2Plans } from "@/components/sites/vertex-v2/VertexV2Plans";

export const metadata: Metadata = {
  title: "KVM VPS Plans & BOLTs Calculator",
  description:
    "Compare all 10 Free BOLTs AMD Ryzen 9 5950X KVM tiers (13 GB to 96 GB DDR4 ECC), calculate your unlock tier, or order Paid Dedicated IPv4 KVM servers.",
};

export default function VertexV2PlansPage() {
  return <VertexV2Plans />;
}
