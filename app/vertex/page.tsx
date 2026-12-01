import type { Metadata } from "next";
import { VertexV2Landing } from "@/components/sites/vertex-v2/VertexV2Landing";

export const metadata: Metadata = {
  title: {
    absolute: "Vertex Nodes | The Bare-Metal Developer Cloud",
  },
  description:
    "Deploy 13 GB to 96 GB DDR4 ECC Proxmox KVM servers on AMD Ryzen 9 5950X nodes in Frankfurt, New York, and Singapore. Free via Discord BOLTs or Paid Dedicated IPv4 from $14/mo.",
};

export default function VertexV2HomePage() {
  return <VertexV2Landing />;
}
