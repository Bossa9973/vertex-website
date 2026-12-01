import type { Metadata } from "next";
import { VertexV2Guides } from "@/components/sites/vertex-v2/VertexV2Guides";

export const metadata: Metadata = {
  title: "Operational Guides · Pterodactyl, Zero-IPv4 SSH & BOLTs",
  description:
    "Step-by-step operational guides for Vertex Nodes: 1-click Pterodactyl Panel + Wings over Cloudflare Tunnels, Zero-IPv4 SSH access, and BOLTs renewals.",
};

export default function VertexV2GuidesPage() {
  return <VertexV2Guides />;
}
