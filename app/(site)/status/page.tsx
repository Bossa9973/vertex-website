import { Activity } from "lucide-react";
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
    <div className="relative overflow-x-clip">
      {/* Page Hero */}
      <section className="relative border-b border-line pt-[calc(var(--nav-height)+40px)] pb-10 sm:pt-[calc(var(--nav-height)+56px)] sm:pb-12">
        <div
          aria-hidden="true"
          className="grid-backdrop pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[min(700px,90vw)] -translate-x-1/2 rounded-full opacity-45 blur-3xl"
          style={{ background: "var(--v-glow-primary)" }}
        />

        <div className="container-page relative space-y-4">
          <div className="inline-flex items-center gap-2 rounded-capsule border border-line-strong bg-plate/90 px-3.5 py-1.5 font-mono text-[11px] font-medium text-muted backdrop-blur-md">
            <Activity className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            <span>Public Telemetry · Sanitized Node Capacity</span>
          </div>

          <h1 className="text-display font-semibold tracking-tight text-text">
            Live Infrastructure Status
          </h1>
          <p className="text-lede max-w-2xl text-muted">
            Real-time health, regional deployment stock, and aggregate RAM &amp; NVMe
            utilization across our AMD Ryzen 9 5950X Proxmox VE KVM fleet and edge
            services.
          </p>
        </div>
      </section>

      {/* Live Status Dashboard */}
      <div className="container-page py-10 sm:py-14">
        <StatusDashboard />
      </div>
    </div>
  );
}
