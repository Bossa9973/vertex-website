"use client";

import { Activity, ArrowRight, Cpu, HardDrive, Server } from "lucide-react";
import Link from "next/link";
import { useVertexCatalog } from "@/lib/catalog-client";
import { HARDWARE_SPECS } from "@/lib/vertex-data";

export function TelemetryStrip() {
  const { data, source, loading } = useVertexCatalog();

  const totalNodes = data.nodes.length;
  const operationalNodes = data.nodes.filter((n) => n.status === "operational").length;
  const inStockNodes = data.nodes.filter((n) => n.in_stock).length;
  const isMaintenance = data.meta.maintenance || data.meta.status === "maintenance";

  return (
    <section
      aria-label="Live platform telemetry"
      className="relative z-10 border-y border-line bg-plate/80 backdrop-blur-md"
    >
      <div className="container-page py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {/* Live Operational Badge */}
            <div className="inline-flex items-center gap-2.5">
              <span
                className={
                  isMaintenance
                    ? "h-2.5 w-2.5 rounded-full bg-warning shadow-[0_0_12px_var(--v-warning)]"
                    : "h-2.5 w-2.5 rounded-full bg-success shadow-[0_0_12px_var(--v-success)]"
                }
                aria-hidden="true"
              />
              <span className="text-sm font-semibold tracking-[-0.01em] text-text">
                {isMaintenance
                  ? "Scheduled Maintenance"
                  : `${operationalNodes}/${totalNodes} Nodes Operational`}
              </span>
              <span className="rounded-capsule border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted">
                {loading
                  ? "Syncing..."
                  : source === "live"
                    ? "Live API"
                    : "Verified Snapshot"}
              </span>
            </div>

            <span className="hidden h-4 w-px bg-line sm:inline-block" aria-hidden="true" />

            {/* Stock Metric */}
            <div className="inline-flex items-center gap-2 text-sm text-muted">
              <Server className="h-4 w-4 text-success" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-text">
                  {inStockNodes}/{totalNodes}
                </strong>{" "}
                Regions In Stock
              </span>
            </div>

            {/* Hardware Metric */}
            <div className="inline-flex items-center gap-2 text-sm text-muted">
              <Cpu className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-text">
                  {HARDWARE_SPECS.cpuModel}
                </strong>{" "}
                · {HARDWARE_SPECS.hypervisor}
              </span>
            </div>

            {/* Memory/Disk Range */}
            <div className="inline-flex items-center gap-2 text-sm text-muted">
              <HardDrive className="h-4 w-4 text-bolts" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-text">13 – 96 GB</strong> DDR4 · NVMe
              </span>
            </div>
          </div>

          <Link
            href="/status"
            className="group inline-flex items-center gap-2 self-start rounded-capsule border border-line bg-surface px-4 py-2 text-xs font-semibold tracking-[-0.01em] text-text transition-colors hover:border-line-strong hover:bg-raised lg:self-auto"
          >
            <Activity className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            <span>Node Status &amp; Capacity</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
