"use client";

import Link from "next/link";
import { useVertexCatalog } from "@/lib/catalog-client";
import { FALLBACK_NODES, HARDWARE_SPECS } from "@/lib/vertex-data";

export function TelemetryStrip() {
  const { data, source, loading } = useVertexCatalog();

  const nodes = data.nodes.length > 0 ? data.nodes : FALLBACK_NODES;
  const totalNodes = nodes.length;
  const operationalNodes = nodes.filter(
    (n) => n.status === "operational",
  ).length;
  const inStockNodes = nodes.filter((n) => n.in_stock).length;
  const isMaintenance =
    data.meta.maintenance || data.meta.status === "maintenance";

  return (
    <section
      aria-label="Live platform telemetry"
      className="relative z-10 border-y border-line bg-plate/80 backdrop-blur-md"
    >
      <div className="container-page py-5">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 xl:flex-nowrap">
            {/* Live Operational Badge */}
            <div className="inline-flex items-center gap-2 whitespace-nowrap">
              <span
                className={
                  isMaintenance
                    ? "h-2.5 w-2.5 shrink-0 rounded-full bg-warning"
                    : "h-2.5 w-2.5 shrink-0 rounded-full bg-success"
                }
                aria-hidden="true"
              />
              <span className="text-[13px] font-semibold tracking-[-0.01em] text-text tabular-nums">
                {isMaintenance
                  ? "Scheduled Maintenance"
                  : `${operationalNodes}/${totalNodes} Nodes Operational`}
              </span>
              <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-muted">
                {loading
                  ? "Syncing"
                  : source === "live"
                    ? "Live API"
                    : "Verified Snapshot"}
              </span>
            </div>

            <span
              className="hidden h-4 w-px shrink-0 bg-line sm:inline-block"
              aria-hidden="true"
            />

            {/* Operational Node Flags + Stock Metric */}
            <div className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] text-muted">
              <span className="inline-flex items-center -space-x-1">
                {nodes.slice(0, 4).map((node) => {
                  const cc = (node.location_code || "de").toLowerCase();
                  return (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      key={node.id}
                      src={`https://flagcdn.com/${cc}.svg`}
                      alt={node.location_name || node.name}
                      width={18}
                      height={18}
                      loading="lazy"
                      className="h-4 w-4 rounded-full border border-neutral-800 object-cover"
                    />
                  );
                })}
              </span>
              <span className="tabular-nums">
                <strong className="font-semibold text-text">
                  {inStockNodes}/{totalNodes}
                </strong>{" "}
                Regions In Stock
              </span>
            </div>

            {/* Hardware Metric */}
            <div className="inline-flex items-center whitespace-nowrap text-[13px] text-muted">
              <span>
                <strong className="font-semibold text-text">
                  {HARDWARE_SPECS.cpuModel}
                </strong>{" "}
                / {HARDWARE_SPECS.hypervisor}
              </span>
            </div>

            {/* Memory/Disk Range */}
            <div className="inline-flex items-center whitespace-nowrap text-[13px] text-muted tabular-nums">
              <span>
                <strong className="font-semibold text-text">13 – 96 GB</strong>{" "}
                DDR4 / NVMe Gen4
              </span>
            </div>
          </div>

          <Link
            href="/status"
            className="inline-flex shrink-0 items-center self-start whitespace-nowrap rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-semibold tracking-[-0.01em] text-text transition-colors hover:border-line-strong hover:bg-raised lg:self-auto"
          >
            Node status &amp; capacity
          </Link>
        </div>
      </div>
    </section>
  );
}
