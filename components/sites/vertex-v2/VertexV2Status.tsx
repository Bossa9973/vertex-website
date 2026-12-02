"use client";

import React from "react";
import { RefreshCw } from "lucide-react";
import { useVertexCatalog } from "@/lib/catalog-client";
import { FALLBACK_TEMPLATES, HARDWARE_SPECS } from "@/lib/vertex-data";
import {
  BrandIcon,
  IsoLocationBadge,
  LiveSourceLabel,
  SegmentedMeter,
  type BrandSlug,
} from "./VertexWebGLPrimitives";
import {
  VERTEX_V2_CONFIG,
  resolveNodeIsoCode,
  resolveNodeRegionLabel,
} from "./vertex-v2-config";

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
  const nodes =
    data.nodes.length > 0 ? data.nodes : VERTEX_V2_CONFIG.fallbackNodes;
  const templates =
    data.templates.length > 0 ? data.templates : FALLBACK_TEMPLATES;
  const operational = nodes.filter((n) => n.status === "operational").length;
  const isoList = nodes.map((n) => resolveNodeIsoCode(n));

  return (
    <>
      <section className="p-6 md:p-10 border-b border-[rgba(255,255,255,0.08)]">
        <div className="max-w-[720px]">
          <div className="inline-flex items-center gap-2 vx-mono text-[11px] uppercase tracking-[0.12em] text-[#E4E4E7] mb-3">
            {source === "live" ? (
              <>
                <span className="vx-status-dot" aria-hidden="true" />
                <span>
                  {operational}/{nodes.length} NODES ONLINE
                </span>
              </>
            ) : (
              <span className="text-[#A1A1AA]">FALLBACK SNAPSHOT</span>
            )}
          </div>
          <h1 className="vx-heading-hero vx-h1 mb-4">Infrastructure Status</h1>
          <p className="text-[15.5px] text-[#A1A1AA] leading-relaxed mb-7">
            Public telemetry across bare-metal {HARDWARE_SPECS.cpuModel}{" "}
            {HARDWARE_SPECS.hypervisor} nodes ({isoList.join(", ")}).
          </p>

          <div className="inline-flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => refresh()}
              disabled={loading}
              className="btn-primary vx-btn-primary-sm"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              {loading ? "Refreshing..." : "Refresh telemetry"}
            </button>
            <LiveSourceLabel source={source} />
          </div>
        </div>
      </section>

      <section className="border-b border-[rgba(255,255,255,0.08)]">
        <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.08)] flex flex-wrap items-center justify-between gap-2">
          <span className="vx-eyebrow !mb-0">REGIONAL BARE-METAL NODES</span>
          <LiveSourceLabel source={source} />
        </div>

        <div className="vx-hairline-grid grid-cols-1 md:grid-cols-3">
          {nodes.map((node) => {
            const ramPct = Math.round(node.memory_utilization_pct ?? 0);
            const diskPct = Math.round(node.disk_utilization_pct ?? 0);
            const inStock = node.in_stock;
            const iso = resolveNodeIsoCode(node);
            const region = resolveNodeRegionLabel(node);

            return (
              <div key={node.id} className="vx-cell p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <IsoLocationBadge code={iso} />
                  <span className="inline-flex items-center gap-1.5 vx-mono text-[11px] uppercase tracking-[0.08em] text-[#E4E4E7]">
                    {inStock && <span className="vx-status-dot" aria-hidden="true" />}
                    <span className={inStock ? "text-[#E4E4E7]" : "text-[#71717A]"}>
                      {inStock ? "IN STOCK" : "OUT OF STOCK"}
                    </span>
                  </span>
                </div>

                <div>
                  <h2 className="text-[18px] font-semibold text-[#F4F4F5]">
                    {node.name}
                  </h2>
                  <p className="text-[13px] text-[#A1A1AA]">
                    {region} · {HARDWARE_SPECS.cpuModel}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between vx-mono text-[11px] mb-1.5">
                      <span className="text-[#A1A1AA]">DDR4 ECC RAM</span>
                      <span className="text-[#E4E4E7]">{ramPct}%</span>
                    </div>
                    <SegmentedMeter percent={ramPct} segments={20} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between vx-mono text-[11px] mb-1.5">
                      <span className="text-[#A1A1AA]">NVME GEN4</span>
                      <span className="text-[#E4E4E7]">{diskPct}%</span>
                    </div>
                    <SegmentedMeter percent={diskPct} segments={20} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.08)]">
          <span className="eyebrow-tag !mb-0">VERIFIED KVM OS IMAGES</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[rgba(255,255,255,0.08)]">
          {templates.map((tpl) => (
            <div
              key={tpl.uuid}
              className="bg-[#060607] p-4 flex items-center gap-3"
            >
              <BrandIcon
                slug={distroSlug(tpl.name)}
                alt={tpl.name}
                monochrome
                className="w-4 h-4 opacity-85"
              />
              <div className="min-w-0">
                <div className="text-[13.5px] font-medium text-[#F4F4F5] truncate">
                  {tpl.name}
                </div>
                <div className="vx-mono text-[11px] text-[#71717A] truncate">
                  Proxmox KVM image
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
