"use client";

import { ArrowsClockwise } from "@phosphor-icons/react";
import Link from "next/link";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn } from "@/lib/utils";
import {
  FALLBACK_NODES,
  FALLBACK_TEMPLATES,
  HARDWARE_SPECS,
  VERTEX_LINKS,
  type CatalogNode,
} from "@/lib/vertex-data";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

function clampPct(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

function utilizationBarClass(pct: number): string {
  if (pct >= 85) return "bg-white";
  return "bg-[#A3A3A3]";
}

function formatUpdatedTimestamp(iso: string | null): string {
  if (!iso) return "Syncing...";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Just now";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZoneName: "short",
  }).format(date);
}

function NodeStatusLabel({ status }: { status: CatalogNode["status"] }) {
  if (status === "maintenance") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono caption-4 font-medium text-white/65">
        <span className="h-1.5 w-1.5 rounded-full bg-[#A3A3A3]" aria-hidden="true" />
        <span>Maintenance</span>
      </span>
    );
  }
  if (status === "full") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono caption-4 font-medium text-white/65">
        <span className="h-1.5 w-1.5 rounded-full bg-[#A3A3A3]" aria-hidden="true" />
        <span>At capacity</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono caption-4 font-medium text-white">
      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
      <span>Operational</span>
    </span>
  );
}

export function StatusDashboard() {
  const { data, source, loading, error, lastUpdatedAt, refresh } =
    useVertexCatalog({ pollIntervalMs: 60000 });

  const showSkeleton = loading && source === "fallback";

  const nodes = data.nodes.length > 0 ? data.nodes : FALLBACK_NODES;
  const templates =
    data.templates.length > 0 ? data.templates : FALLBACK_TEMPLATES;
  const isMaintenance =
    Boolean(data.meta.maintenance) || data.meta.status === "maintenance";
  const appsEnabled = Boolean(data.meta.app_installation_enabled);

  const operationalCount = nodes.filter((n) => n.status === "operational").length;
  const inStockCount = nodes.filter((n) => n.in_stock).length;

  const platformServices = [
    {
      id: "panel",
      name: "Vertex Panel",
      endpoint: "dash.vertexnodes.top",
      description:
        "Client dashboard, OAuth login, BOLTs ledger, Proxmox KVM controls, and noVNC console.",
      state: isMaintenance ? ("maintenance" as const) : ("operational" as const),
      stateLabel: undefined,
      href: VERTEX_LINKS.panel,
      external: true,
    },
    {
      id: "ssh-relay",
      name: "Reverse SSH relay",
      endpoint: VERTEX_LINKS.sshHost,
      description:
        "Zero IPv4 sish SSH relay with tmate, sshx, and browser noVNC console access.",
      state: isMaintenance ? ("maintenance" as const) : ("operational" as const),
      stateLabel: undefined,
      href: "/apps#zero-ipv4-ssh",
      external: false,
    },
    {
      id: "app-provisioner",
      name: "1 click app provisioner",
      endpoint: "QEMU Guest Agent · Cloudflared",
      description:
        "Automated bootstrapper for Pterodactyl Panel + Wings and Incus VPS Discord Bot + VMGuard.",
      state:
        isMaintenance || !appsEnabled
          ? ("maintenance" as const)
          : ("operational" as const),
      stateLabel: !appsEnabled && !isMaintenance ? "Paused" : undefined,
      href: "/apps",
      external: false,
    },
    {
      id: "eon-ai",
      name: "Eon AI support & CLI gateway",
      endpoint: "discord.gg/freevps · Eon CLI",
      description:
        "Discord troubleshooting assistant, ticket auditing, and OAuth device authorization.",
      state: isMaintenance ? ("maintenance" as const) : ("operational" as const),
      stateLabel: undefined,
      href: VERTEX_LINKS.discord,
      external: true,
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Telemetry Source & Refresh Bar */}
      <div className="flex flex-col gap-3 border-b border-[#272727] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono caption-4 text-white/65">
          <span className="inline-flex items-center gap-2 font-medium text-white">
            <span
              aria-hidden="true"
              className={cn(
                "h-2 w-2 rounded-full",
                source === "live" ? "bg-[#10B981]" : "bg-[#A3A3A3]",
              )}
            />
            <span>
              {source === "live"
                ? "Live from Vertex Panel"
                : "Cached fallback snapshot (live API unreachable)"}
            </span>
          </span>

          {source === "live" && (
            <>
              <span aria-hidden="true" className="text-[#313131]">
                /
              </span>
              <span className="tabular-nums">
                Updated: {formatUpdatedTimestamp(lastUpdatedAt)}
              </span>
            </>
          )}

          <span aria-hidden="true" className="hidden text-[#313131] md:inline">
            /
          </span>
          <span className="hidden text-white/45 md:inline">
            Auto poll 60s
          </span>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
          className={cn(
            "panel-btn-secondary button-sm inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 self-start px-4 font-mono text-white transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 sm:self-auto",
            FOCUS_RING,
          )}
        >
          <ArrowsClockwise
            className={cn("h-3.5 w-3.5 text-white", loading && "animate-spin")}
            weight="regular"
            aria-hidden="true"
          />
          <span>{loading ? "Refreshing..." : "Refresh"}</span>
        </button>
      </div>

      {/* Overall Status + Summary Metrics Connected Hairline Container */}
      <section
        aria-label="Overall Platform Status"
        className="panel-surface scroll-mt-28 overflow-hidden"
      >
        <div className="flex flex-col gap-5 border-b border-[#272727] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                aria-hidden="true"
                className={cn(
                  "h-2.5 w-2.5 rounded-full",
                  isMaintenance ? "bg-[#A3A3A3]" : "bg-[#10B981]",
                )}
              />
              <h2 className="heading-3 text-white">
                {isMaintenance
                  ? "Maintenance mode active"
                  : "All systems operational"}
              </h2>
              <span className="rounded border border-[#272727] bg-black px-2 py-0.5 font-mono caption-4 text-white/75">
                {data.meta.status}
              </span>
            </div>
            <p className="body-4 max-w-2xl text-white/65 tabular-nums">
              {isMaintenance
                ? "Scheduled maintenance is in progress on Vertex Panel. Running workloads remain isolated; check Discord for live updates."
                : `${operationalCount} of ${nodes.length} Proxmox KVM nodes are operational, with ${inStockCount} ${inStockCount === 1 ? "node" : "nodes"} accepting new deployments.`}
            </p>
            {source === "fallback" && error && (
              <p className="font-mono caption-4 text-white/45">
                Upstream note: {error}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "panel-cta button-md inline-flex h-10 items-center px-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]",
                FOCUS_RING,
              )}
            >
              Open Panel
            </a>
            <Link
              href="/plans"
              className={cn(
                "panel-btn-secondary button-md inline-flex h-10 items-center px-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98]",
                FOCUS_RING,
              )}
            >
              View plans
            </Link>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 gap-px bg-[#272727] lg:grid-cols-4">
          <div className="bg-[#181818] p-5 sm:p-6">
            <p className="font-mono caption-4 text-white/65">
              Visible nodes
            </p>
            {showSkeleton ? (
              <div className="mt-2 h-9 w-16 animate-pulse rounded bg-[#272727]" />
            ) : (
              <p className="mt-2 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                {nodes.length}
              </p>
            )}
            <p className="mt-1 caption-4 text-white/45 tabular-nums">
              {operationalCount} operational · KVM
            </p>
          </div>

          <div className="bg-[#181818] p-5 sm:p-6">
            <p className="font-mono caption-4 text-white/65">
              In stock nodes
            </p>
            {showSkeleton ? (
              <div className="mt-2 h-9 w-20 animate-pulse rounded bg-[#272727]" />
            ) : (
              <p className="mt-2 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                {inStockCount}
                <span className="body-3 font-normal text-white/45">
                  /{nodes.length}
                </span>
              </p>
            )}
            <p className="mt-1 caption-4 text-white/45">
              {inStockCount > 0 ? "Accepting deploys" : "Awaiting restock"}
            </p>
          </div>

          <div className="bg-[#181818] p-5 sm:p-6">
            <p className="font-mono caption-4 text-white/65">
              OS templates
            </p>
            {showSkeleton ? (
              <div className="mt-2 h-9 w-16 animate-pulse rounded bg-[#272727]" />
            ) : (
              <p className="mt-2 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                {templates.length}
              </p>
            )}
            <p className="mt-1 caption-4 text-white/45">
              Cloud Init ready
            </p>
          </div>

          <div className="bg-[#181818] p-5 sm:p-6">
            <p className="font-mono caption-4 text-white/65">
              1 click apps
            </p>
            {showSkeleton ? (
              <div className="mt-2 h-9 w-24 animate-pulse rounded bg-[#272727]" />
            ) : (
              <p
                className={cn(
                  "mt-2 font-mono text-2xl font-bold tracking-tight sm:text-3xl",
                  appsEnabled && !isMaintenance
                    ? "text-white"
                    : "text-white/65",
                )}
              >
                {isMaintenance
                  ? "Maint."
                  : appsEnabled
                    ? "Enabled"
                    : "Paused"}
              </p>
            )}
            <p className="mt-1 caption-4 text-white/45">
              Pterodactyl &amp; Incus
            </p>
          </div>
        </div>
      </section>

      {/* Proxmox KVM Node Fleet */}
      <section
        id="nodes"
        aria-labelledby="nodes-grid-heading"
        className="scroll-mt-28 space-y-5"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono caption-4 text-white/65">
              ./nodes · Compute fleet
            </p>
            <h2
              id="nodes-grid-heading"
              className="mt-1 heading-3 text-white"
            >
              Proxmox KVM nodes
            </h2>
          </div>
          <p className="font-mono caption-4 text-white/45">
            Aggregate utilization only · zero private host metadata
          </p>
        </div>

        {showSkeleton ? (
          <div
            aria-label="Loading Proxmox KVM nodes"
            className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#272727] bg-[#272727] md:grid-cols-2 lg:grid-cols-3"
          >
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between bg-[#181818] p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <div className="h-3.5 w-28 animate-pulse rounded bg-[#272727]" />
                    <div className="h-5 w-36 animate-pulse rounded bg-[#272727]" />
                  </div>
                  <div className="h-5 w-16 animate-pulse rounded bg-[#272727]" />
                </div>
                <div className="h-10 w-full animate-pulse rounded bg-[#272727]" />
                <div className="space-y-3">
                  <div className="h-5 w-full animate-pulse rounded bg-[#272727]" />
                  <div className="h-5 w-full animate-pulse rounded bg-[#272727]" />
                </div>
                <div className="h-4 w-full animate-pulse rounded bg-[#272727]" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#272727] bg-[#272727] md:grid-cols-2 lg:grid-cols-3">
            {nodes.map((node) => {
              const memPct = clampPct(node.memory_utilization_pct);
              const diskPct = clampPct(node.disk_utilization_pct);
              const regionCode = (node.location_code || "GLB").toUpperCase();

              return (
                <article
                  key={node.id}
                  className="flex min-w-0 flex-col justify-between bg-[#181818] p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono caption-4 font-semibold text-white/65">
                          {regionCode} · {node.location_name || "Global region"}
                        </p>
                        <h3 className="mt-1 title-3 text-white">
                          {node.name}
                        </h3>
                      </div>

                      <span
                        className={cn(
                          "shrink-0 rounded px-2 py-0.5 font-mono caption-4 font-semibold",
                          node.in_stock
                            ? "bg-white text-black"
                            : "border border-[#272727] bg-black text-white/65",
                        )}
                      >
                        {node.in_stock ? "In stock" : "Full"}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-y border-[#272727] py-2.5">
                      <span className="font-mono caption-4 text-white/45">
                        State
                      </span>
                      <NodeStatusLabel status={node.status} />
                    </div>

                    <div className="mt-4 space-y-3.5">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between caption-4">
                          <span className="text-white/65">Aggregate RAM</span>
                          <span className="font-mono font-semibold text-white tabular-nums">
                            {memPct}%
                          </span>
                        </div>
                        <div
                          role="progressbar"
                          aria-valuenow={memPct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${node.name} RAM utilization`}
                          className="h-1.5 w-full overflow-hidden rounded-full bg-[#272727]"
                        >
                          <div
                            className={cn(
                              "h-full rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                              utilizationBarClass(memPct),
                            )}
                            style={{ width: `${memPct}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between caption-4">
                          <span className="text-white/65">
                            Aggregate NVMe disk
                          </span>
                          <span className="font-mono font-semibold text-white tabular-nums">
                            {diskPct}%
                          </span>
                        </div>
                        <div
                          role="progressbar"
                          aria-valuenow={diskPct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${node.name} Disk utilization`}
                          className="h-1.5 w-full overflow-hidden rounded-full bg-[#272727]"
                        >
                          <div
                            className={cn(
                              "h-full rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                              utilizationBarClass(diskPct),
                            )}
                            style={{ width: `${diskPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#272727] pt-3.5 font-mono caption-4">
                    <span className="text-white/45">
                      {HARDWARE_SPECS.cpuModel}
                    </span>
                    {node.in_stock && node.status === "operational" ? (
                      <a
                        href={VERTEX_LINKS.panel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "rounded font-semibold text-white underline-offset-4 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:underline",
                          FOCUS_RING,
                        )}
                      >
                        Deploy
                      </a>
                    ) : (
                      <span className="text-white/45">Queue paused</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Core Platform Services */}
      <section
        id="services"
        aria-labelledby="core-services-heading"
        className="scroll-mt-28 space-y-5"
      >
        <div>
          <p className="font-mono caption-4 text-white/65">
            ./services · Control plane &amp; edge relays
          </p>
          <h2
            id="core-services-heading"
            className="mt-1 heading-3 text-white"
          >
            Core platform services
          </h2>
        </div>

        <div className="panel-surface divide-y divide-[#272727] overflow-hidden">
          {platformServices.map((service) => {
            const isHealthy = service.state === "operational";
            const statusText =
              service.stateLabel ?? (isHealthy ? "Operational" : "Maintenance");

            return (
              <div
                key={service.id}
                className="flex flex-col gap-3 p-5 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F]/60 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="title-3 text-white">
                      {service.name}
                    </h3>
                    <span className="font-mono caption-4 text-white/45">
                      {service.endpoint}
                    </span>
                  </div>
                  <p className="max-w-2xl caption-4 leading-relaxed text-white/65">
                    {service.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 font-mono caption-4 font-medium",
                      isHealthy ? "text-white" : "text-white/65",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        isHealthy ? "bg-[#10B981]" : "bg-[#A3A3A3]",
                      )}
                    />
                    <span>{statusText}</span>
                  </span>

                  {service.external ? (
                    <a
                      href={service.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "panel-btn-secondary button-sm inline-flex h-8 items-center px-3 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98]",
                        FOCUS_RING,
                      )}
                    >
                      Open
                    </a>
                  ) : (
                    <Link
                      href={service.href}
                      className={cn(
                        "panel-btn-secondary button-sm inline-flex h-8 items-center px-3 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98]",
                        FOCUS_RING,
                      )}
                    >
                      Details
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* OS Templates Strip */}
      <section
        id="templates"
        aria-labelledby="status-templates-heading"
        className="plate-card scroll-mt-28 p-6"
      >
        <div className="flex flex-col gap-2 border-b border-[#272727] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="status-templates-heading"
              className="title-3 text-white tabular-nums"
            >
              Provisionable OS templates ({templates.length})
            </h2>
            <p className="caption-4 text-white/65">
              Verified Cloud Init images available across active nodes.
            </p>
          </div>
          <Link
            href="/plans#templates"
            className={cn(
              "rounded font-mono caption-4 font-medium text-white underline-offset-4 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:underline",
              FOCUS_RING,
            )}
          >
            OS policy &amp; plans
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {showSkeleton
            ? Array.from({ length: 6 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-8 w-28 animate-pulse rounded-lg bg-[#272727]"
                />
              ))
            : templates.map((tpl) => (
                <span
                  key={tpl.uuid}
                  className="rounded-lg border border-[#272727] bg-black px-3 py-1.5 font-mono caption-4 text-white/90"
                >
                  {tpl.name}
                </span>
              ))}
        </div>
      </section>
    </div>
  );
}
