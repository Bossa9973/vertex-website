"use client";

import React from "react";
import {
  Activity,
  CheckCircle2,
  HardDrive,
  RefreshCw,
  Server,
  Terminal,
} from "lucide-react";
import { useVertexCatalog } from "@/lib/catalog-client";
import {
  FALLBACK_NODES,
  FALLBACK_TEMPLATES,
  HARDWARE_SPECS,
} from "@/lib/vertex-data";
import {
  BrandIcon,
  RegionFlag,
  SegmentedMeter,
  SpotlightSurface,
  type BrandSlug,
} from "./VertexWebGLPrimitives";

function distroSlug(name: string): BrandSlug {
  const n = name.toLowerCase();
  if (n.includes("ubuntu")) return "ubuntu";
  if (n.includes("debian")) return "debian";
  if (n.includes("alma")) return "almalinux";
  if (n.includes("alpine")) return "alpine";
  if (n.includes("arch")) return "archlinux";
  if (n.includes("windows")) return "windows";
  return "linux";
}

export function VertexV2Status() {
  const { data, source, loading, refresh } = useVertexCatalog();
  const nodes = data.nodes.length > 0 ? data.nodes : FALLBACK_NODES;
  const templates =
    data.templates.length > 0 ? data.templates : FALLBACK_TEMPLATES;
  const operational = nodes.filter((n) => n.status === "operational").length;

  return (
    <>
      <section className="pt-32 md:pt-36 pb-16 border-b border-neutral-900">
        <div className="vx-container text-center max-w-[740px]">
          <span className="vx-section-tag mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            {operational}/{nodes.length} Ryzen 9 nodes operational
          </span>
          <h1 className="vx-heading-hero vx-h1 mb-4">Infrastructure Status</h1>
          <p className="text-[16px] text-neutral-400 leading-relaxed mb-7">
            Public sanitized telemetry across our bare-metal{" "}
            {HARDWARE_SPECS.cpuModel} {HARDWARE_SPECS.hypervisor} fleet in
            Frankfurt, New York, and Singapore.
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => refresh()}
              disabled={loading}
              className="vx-btn-primary vx-btn-primary-sm"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              {loading ? "Refreshing..." : "Refresh telemetry"}
            </button>
            <span className="vx-mono text-[12px] text-neutral-500">
              Source: {source === "live" ? "live /api/catalog" : "fallback snapshot"}
            </span>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="vx-container space-y-12">
          <div>
            <span className="vx-section-tag mb-4">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              Regional Bare-Metal Nodes
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {nodes.map((node) => {
                const ramPct = Math.round(node.memory_utilization_pct ?? 62);
                const diskPct = Math.round(node.disk_utilization_pct ?? 51);
                const inStock = node.in_stock;
                return (
                  <SpotlightSurface key={node.id} className="p-6 space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-2.5">
                        <RegionFlag code={node.location_code ?? "DE"} />
                        <span className="vx-mono text-[12px] text-neutral-400">
                          {node.location_code ?? "DE"}
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-0.5 rounded-full border ${
                          inStock
                            ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-300"
                            : "bg-amber-500/10 border-amber-500/25 text-amber-300"
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {inStock ? "In Stock" : "Waitlist"}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-[20px] font-semibold text-white">
                        {node.name}
                      </h2>
                      <p className="text-[13px] text-neutral-400">
                        {node.location_name ?? ""} · {HARDWARE_SPECS.cpuModel}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-[12px] mb-1.5">
                          <span className="text-neutral-400 inline-flex items-center gap-1.5">
                            <Server className="w-3.5 h-3.5" /> DDR4 ECC RAM
                          </span>
                          <span className="vx-mono text-white">{ramPct}%</span>
                        </div>
                        <SegmentedMeter percent={ramPct} tone="blue" segments={20} />
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-[12px] mb-1.5">
                          <span className="text-neutral-400 inline-flex items-center gap-1.5">
                            <HardDrive className="w-3.5 h-3.5" /> NVMe Gen4
                          </span>
                          <span className="vx-mono text-white">{diskPct}%</span>
                        </div>
                        <SegmentedMeter
                          percent={diskPct}
                          tone="emerald"
                          segments={20}
                        />
                      </div>
                    </div>
                  </SpotlightSurface>
                );
              })}
            </div>
          </div>

          <div className="pt-8 vx-divider">
            <span className="vx-section-tag mb-4">
              <Terminal className="w-3.5 h-3.5 text-blue-400" />
              Verified OS Images
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {templates.map((tpl) => (
                <SpotlightSurface key={tpl.uuid} className="p-4 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-black border border-neutral-800 flex items-center justify-center shrink-0">
                    <BrandIcon
                      slug={distroSlug(tpl.name)}
                      alt={tpl.name}
                      className="w-5 h-5"
                    />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold text-white truncate">
                      {tpl.name}
                    </div>
                    <div className="text-[12px] text-neutral-400 truncate">
                      Proxmox KVM image
                    </div>
                  </div>
                </SpotlightSurface>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
