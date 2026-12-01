import type { Metadata } from "next";
import { VertexV2Status } from "@/components/sites/vertex-v2/VertexV2Status";

export const metadata: Metadata = {
  title: "Live Infrastructure Status",
  description:
    "Live Proxmox VE KVM node capacity, regional RAM & NVMe utilization, stock availability, and platform health across Frankfurt, New York, and Singapore.",
};

export default function VertexV2StatusPage() {
  return <VertexV2Status />;
}
