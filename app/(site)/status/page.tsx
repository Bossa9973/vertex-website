import type { Metadata } from "next";
import { StatusDashboard } from "@/components/status/status-dashboard";

export const metadata: Metadata = {
  title: "Live Infrastructure Status",
  description:
    "Live Proxmox VE KVM node capacity, regional RAM & NVMe utilization, stock availability, OS templates, and core platform health for Vertex Nodes.",
  alternates: { canonical: "/status" },
  openGraph: {
    title: "Live Infrastructure Status · Vertex Nodes",
    description:
      "Real time Proxmox KVM node availability, regional utilization, and core platform service status.",
    url: "/status",
  },
  twitter: {
    title: "Live Infrastructure Status · Vertex Nodes",
    description:
      "Check live Vertex Nodes stock, Proxmox KVM node utilization, and core service health.",
  },
};

export default function StatusPage() {
  return (
    <div className="bg-black">
      {/* Page Header */}
      <section className="border-b border-[#272727] pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="container-page space-y-3">
          <p className="font-mono caption-4 text-white/65">
            ./status · Public telemetry · Sanitized node capacity
          </p>
          <h1 className="heading-1 text-white">
            Infrastructure status
          </h1>
          <p className="body-2 max-w-2xl text-white/65">
            Regional deployment stock, aggregate RAM and NVMe utilization, and
            control plane service health across the Ryzen 9 5950X Proxmox KVM
            fleet.
          </p>
        </div>
      </section>

      {/* Live Status Dashboard */}
      <div className="container-page py-12 sm:py-16">
        <StatusDashboard />
      </div>
    </div>
  );
}
