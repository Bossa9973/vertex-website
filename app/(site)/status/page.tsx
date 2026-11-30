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
      "Real-time Proxmox KVM node availability, regional utilization, and core platform service status.",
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
      <section className="border-b border-white/[0.08] pt-[calc(var(--nav-height)+40px)] pb-10 sm:pt-[calc(var(--nav-height)+56px)] sm:pb-12">
        <div className="container-page space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
            Public Telemetry · Sanitized Node Capacity
          </p>
          <h1 className="text-display font-semibold tracking-tight text-white">
            Infrastructure Status
          </h1>
          <p className="text-lede max-w-2xl text-neutral-400">
            Regional deployment stock, aggregate RAM and NVMe utilization, and
            control-plane service health across the Ryzen 9 5950X Proxmox KVM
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
