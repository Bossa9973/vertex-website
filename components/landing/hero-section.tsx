"use client";

import {
  ArrowRight,
  CheckCircle,
  GlobeHemisphereWest,
  LockKey,
  ShieldCheck,
} from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BoltMark } from "@/components/vertex-logo";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn } from "@/lib/utils";
import {
  FALLBACK_NODES,
  HARDWARE_SPECS,
  VERTEX_LINKS,
  type CatalogNode,
} from "@/lib/vertex-data";

type TopologyMode = "tunnel" | "ipv4";

function formatNodeCity(node: CatalogNode): string {
  const raw = (node.location_name ?? node.name).trim();
  const code = node.location_code?.toUpperCase();
  if (raw.includes("Frankfurt") || code === "DE") return "Frankfurt";
  if (raw.includes("New York") || code === "US") return "New York";
  if (raw.includes("Singapore") || code === "SG") return "Singapore";
  return raw.split(",")[0]?.trim() || raw;
}

function getRegionCode(node: CatalogNode): string {
  const code = node.location_code?.toUpperCase();
  if (code) return code;
  const raw = (node.location_name ?? node.name).toLowerCase();
  if (raw.includes("frankfurt")) return "DE";
  if (raw.includes("new york")) return "US";
  if (raw.includes("singapore")) return "SG";
  return "NODE";
}

export function HeroSection() {
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [topology, setTopology] = useState<TopologyMode>("tunnel");
  const { data, loading, source } = useVertexCatalog();
  const mountStartRef = useRef<number | null>(null);

  useEffect(() => {
    if (mountStartRef.current === null) {
      mountStartRef.current = performance.now();
    }
    if (loading) return;

    const frameId = window.requestAnimationFrame(() => {
      const entries = performance.getEntriesByType("resource");
      const catalogEntry = [...entries]
        .reverse()
        .find((entry) => entry.name.includes("/api/catalog"));

      const fallbackDuration =
        mountStartRef.current !== null
          ? performance.now() - mountStartRef.current
          : 1;

      const measured =
        catalogEntry && catalogEntry.duration > 0
          ? Math.round(catalogEntry.duration)
          : Math.round(fallbackDuration);

      setLatencyMs(Math.max(1, measured));
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [loading]);

  const nodes = data.nodes.length > 0 ? data.nodes : FALLBACK_NODES;
  const operationalNodes = nodes.filter(
    (node) => node.status === "operational",
  ).length;
  const isMaintenance =
    Boolean(data.meta.maintenance) || data.meta.status === "maintenance";
  const isInitialLoading = loading && source === "fallback";
  const discordMembers =
    typeof data.meta.discord_members === "number" &&
    data.meta.discord_members > 0
      ? data.meta.discord_members
      : null;

  return (
    <section
      id="compute"
      aria-labelledby="hero-heading"
      className="hero-atmosphere relative overflow-x-clip border-b border-white/[0.08] bg-[#06070a] pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_25%,transparent_80%)]"
      />

      <div className="container-page relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Cols: Value Proposition & Live Telemetry */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-white/10 bg-[#0c1018]/90 px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:rounded-full">
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full",
                  isInitialLoading
                    ? "animate-pulse bg-slate-500"
                    : isMaintenance
                      ? "bg-amber-400"
                      : "bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.65)]",
                )}
              />
              <span className="caption-4 font-mono tabular-nums text-slate-200">
                {HARDWARE_SPECS.cpuModel} · Proxmox KVM
              </span>
              <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
                /
              </span>
              <span className="caption-4 font-mono tabular-nums text-sky-300">
                {isInitialLoading
                  ? "Syncing nodes…"
                  : `${operationalNodes}/${nodes.length} nodes online`}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="heading-1 hero-heading-gradient mt-5 max-w-[16ch]"
            >
              Bare-metal Ryzen 9. Free via BOLTs or $14/mo.
            </h1>

            <p className="body-3 mt-5 max-w-[58ch] text-slate-300">
              Deploy <strong className="font-semibold text-white">13 GB to 96 GB DDR4 ECC</strong> KVM
              servers across Frankfurt, New York, and Singapore. Launch 1-click
              Pterodactyl over Cloudflare Tunnel with zero public IPv4 required,
              or upgrade to dedicated IPv4 with zero 72h checks.
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={VERTEX_LINKS.panelRegister}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#06070a] shadow-[0_10px_30px_-10px_rgba(56,189,248,0.45)] transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-sky-100 active:scale-[0.98]"
              >
                <span>Create free server</span>
                <ArrowRight className="h-4 w-4 shrink-0" weight="bold" aria-hidden="true" />
              </a>

              <a
                href="#tiers"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0c1018] px-5 py-3 text-sm font-semibold text-white transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/25 hover:bg-[#121826] active:scale-[0.98]"
              >
                <span>Compare plans</span>
              </a>

              <Link
                href="/plans"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <span>Full catalog</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Verified Hardware & API Proof Strip */}
            <dl className="mt-8 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
              <div>
                <dt className="caption-5 font-mono text-slate-400">Processor</dt>
                <dd className="caption-3 mt-1 font-mono text-white">
                  Ryzen 9 5950X
                </dd>
              </div>
              <div>
                <dt className="caption-5 font-mono text-slate-400">Memory</dt>
                <dd className="caption-3 mt-1 font-mono tabular-nums text-white">
                  13–96 GB ECC
                </dd>
              </div>
              <div>
                <dt className="caption-5 font-mono text-slate-400">Storage</dt>
                <dd className="caption-3 mt-1 font-mono text-white">
                  NVMe Gen4 SSD
                </dd>
              </div>
              <div>
                <dt className="caption-5 font-mono text-slate-400">
                  {discordMembers ? "Discord / API" : "Panel API"}
                </dt>
                <dd className="caption-3 mt-1 font-mono tabular-nums text-emerald-400">
                  {discordMembers
                    ? `${discordMembers.toLocaleString("en-US")} members`
                    : latencyMs !== null
                      ? `${latencyMs} ms live`
                      : "Live telemetry"}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right 5 Cols: Live Regional Cluster & Network Topology Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="vertex-card relative overflow-hidden p-4 sm:p-5">
              {/* Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
                <div className="flex items-center gap-2">
                  <GlobeHemisphereWest
                    className="h-4 w-4 text-sky-400"
                    weight="regular"
                    aria-hidden="true"
                  />
                  <span className="caption-3 font-mono text-white">
                    Bare-metal cluster
                  </span>
                </div>
                <span className="caption-5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono tabular-nums text-emerald-300">
                  {source === "live" ? "Live catalog" : "Edge telemetry"}
                </span>
              </div>

              {/* 3 Real Nodes from /api/catalog */}
              <div className="mt-3.5 space-y-2.5">
                {nodes.slice(0, 3).map((node) => {
                  const memPct = Math.min(
                    100,
                    Math.max(0, Math.round(node.memory_utilization_pct)),
                  );
                  const diskPct = Math.min(
                    100,
                    Math.max(0, Math.round(node.disk_utilization_pct)),
                  );
                  const city = formatNodeCity(node);
                  const code = getRegionCode(node);
                  const online = node.status === "operational";

                  return (
                    <div
                      key={node.id}
                      className="rounded-xl border border-white/[0.08] bg-[#06070a]/80 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="inline-flex h-6 w-8 shrink-0 items-center justify-center rounded border border-white/10 bg-[#121826] font-mono text-[11px] font-semibold text-sky-300">
                            {code}
                          </span>
                          <div className="min-w-0">
                            <p className="title-4 truncate text-white">{city}</p>
                            <p className="caption-5 truncate font-mono text-slate-400">
                              {node.name}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5 font-mono text-[11px]">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              online ? "bg-[#10B981]" : "bg-amber-400",
                            )}
                          />
                          <span
                            className={
                              online ? "text-emerald-300" : "text-amber-300"
                            }
                          >
                            {node.in_stock ? "In stock" : node.status}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2.5 grid grid-cols-2 gap-3">
                        <div>
                          <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                            <span>RAM</span>
                            <span className="tabular-nums text-slate-200">
                              {memPct}%
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                            <div
                              className="h-full origin-left rounded-full bg-gradient-to-r from-sky-400 to-blue-500 transition-transform duration-500"
                              style={{ transform: `scaleX(${memPct / 100})` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                            <span>NVMe</span>
                            <span className="tabular-nums text-slate-200">
                              {diskPct}%
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                            <div
                              className="h-full origin-left rounded-full bg-emerald-400/80 transition-transform duration-500"
                              style={{ transform: `scaleX(${diskPct / 100})` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Interactive Routing Toggle: Zero-IPv4 Tunnel vs Dedicated IPv4 */}
              <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#06070a]/90 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="caption-5 font-mono text-slate-400">
                    Ingress architecture
                  </span>
                  <div
                    role="tablist"
                    aria-label="Network ingress architecture"
                    className="inline-flex rounded-lg border border-white/10 bg-[#0c1018] p-0.5"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={topology === "tunnel"}
                      onClick={() => setTopology("tunnel")}
                      className={cn(
                        "cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                        topology === "tunnel"
                          ? "bg-sky-500/20 text-sky-300"
                          : "text-slate-400 hover:text-white",
                      )}
                    >
                      Free Tunnel
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={topology === "ipv4"}
                      onClick={() => setTopology("ipv4")}
                      className={cn(
                        "cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                        topology === "ipv4"
                          ? "bg-blue-500/25 text-blue-200"
                          : "text-slate-400 hover:text-white",
                      )}
                    >
                      Paid IPv4
                    </button>
                  </div>
                </div>

                {topology === "tunnel" ? (
                  <div className="mt-3 space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-sky-500/20 bg-sky-500/[0.06] px-3 py-2">
                      <span className="flex items-center gap-2 text-slate-200">
                        <LockKey className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                        <span>Cloudflare Tunnel</span>
                      </span>
                      <span className="text-sky-300">localhost:80 / :8080</span>
                    </div>
                    <div className="flex items-center justify-between px-1 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <BoltMark className="h-3 w-3 text-amber-400" />
                        <span>Earned via BOLTs</span>
                      </span>
                      <span>SSH: {VERTEX_LINKS.sshHost}</span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-blue-500/25 bg-blue-500/[0.08] px-3 py-2">
                      <span className="flex items-center gap-2 text-slate-200">
                        <ShieldCheck className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                        <span>Dedicated Public IPv4</span>
                      </span>
                      <span className="text-blue-200">All TCP/UDP ports</span>
                    </div>
                    <div className="flex items-center justify-between px-1 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1.5 text-emerald-300">
                        <CheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Zero 72h checks</span>
                      </span>
                      <span>From $14/mo crypto</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
