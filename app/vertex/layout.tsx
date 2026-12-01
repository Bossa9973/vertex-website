import type { Metadata } from "next";
import "@/components/sites/vertex-v2/vertex-v2.css";
import { VertexV2Shell } from "@/components/sites/vertex-v2/VertexV2Shell";

export const metadata: Metadata = {
  title: {
    default: "Vertex Nodes | Bare-Metal Ryzen 9 5950X KVM Cloud",
    template: "%s · Vertex Nodes",
  },
  description:
    "Deploy 13 GB to 96 GB DDR4 ECC Proxmox KVM servers on bare-metal AMD Ryzen 9 5950X nodes in Frankfurt, New York, and Singapore. Free via Discord BOLTs or Dedicated IPv4 from $14/mo.",
};

export default function VertexV2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <VertexV2Shell>{children}</VertexV2Shell>;
}
