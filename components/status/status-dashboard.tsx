"use client";

import { ArrowPathIcon } from "@heroicons/react/24/outline";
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

function clampPct(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

function utilizationBarClass(pct: number): string {
  if (pct >= 90) return "bg-rose-500";
  if (pct >= 75) return "bg-amber-400";
  return "bg-blue-500";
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
      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-amber-400">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
        <span>Maintenance</span>
      </span>
    );
  }
  if (status === "full") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-amber-400">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
        <span>At Capacity</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-400">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
      <span>Operational</span>
    </span>
  );
}

export function StatusDashboard() {
  const { data, source, loading, error, lastUpdatedAt, refresh } =
    useVertexCatalog({ pollIntervalMs: 60000 });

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
      name: "Reverse SSH Relay",
      endpoint: VERTEX_LINKS.sshHost,
      description:
        "Zero-IPv4 sish SSH relay with tmate, sshx, and browser noVNC console access.",
      state: isMaintenance ? ("maintenance" as const) : ("operational" as const),
      stateLabel: undefined,
      href: "/apps#zero-ipv4-ssh",
      external: false,
    },
    {
      id: "app-provisioner",
      name: "1-Click App Provisioner",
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
      name: "Eon AI Support & CLI Gateway",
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
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-neutral-400">
          <span className="inline-flex items-center gap-2 font-medium text-white">
            <span
              aria-hidden="true"
              className={cn(
                "h-2 w-2 rounded-full",
                source === "live" ? "bg-emerald-400" : "bg-neutral-500",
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
              <span aria-hidden="true" className="text-white/20">
                /
              </span>
              <span className="tabular-nums">
                Updated: {formatUpdatedTimestamp(lastUpdatedAt)}
              </span>
            </>
          )}

          <span aria-hidden="true" className="hidden text-white/20 md:inline">
            /
          </span>
          <span className="hidden text-neutral-500 md:inline">
            Auto-poll 60s
          </span>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
          className="panel-btn-secondary inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl px-4 font-mono text-xs font-medium text-neutral-200 transition-colors hover:border-white/25 hover:text-white disabled:cursor-wait disabled:opacity-60 sm:self-auto"
        >
          <ArrowPathIcon
            className={cn("h-3.5 w-3.5 text-blue-400", loading && "animate-spin")}
            aria-hidden="true"
          />
          <span>{loading ? "Refreshing..." : "Refresh"}</span>
        </button>
      </div>

      {/* Overall Status + Summary Metrics Connected Hairline Container */}
      <section
        aria-label="Overall Platform Status"
        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]"
      >
        <div className="flex flex-col gap-5 border-b border-white/[0.08] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                aria-hidden="true"
                className={cn(
                  "h-2.5 w-2.5 rounded-full",
                  isMaintenance ? "bg-amber-400" : "bg-emerald-400",
                )}
              />
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                {isMaintenance
                  ? "Maintenance Mode Active"
                  : "All Systems Operational"}
              </h2>
              <span
                className={cn(
                  "font-mono text-xs uppercase tracking-wider",
                  isMaintenance ? "text-amber-400" : "text-emerald-400",
                )}
              >
                {data.meta.status}
              </span>
            </div>
            <p className="max-w-2xl text-sm text-neutral-400">
              {isMaintenance
                ? "Scheduled maintenance is in progress on Vertex Panel. Running workloads remain isolated; check Discord for live updates."
                : `${operationalCount} of ${nodes.length} Proxmox KVM nodes are operational, with ${inStockCount} ${inStockCount === 1 ? "node" : "nodes"} accepting new deployments.`}
            </p>
            {source === "fallback" && error && (
              <p className="font-mono text-xs text-neutral-500">
                Upstream note: {error}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="panel-cta inline-flex h-10 items-center rounded-xl px-5 text-sm font-semibold transition-opacity hover:opacity-95"
            >
              Open Panel
            </a>
            <Link
              href="/plans"
              className="panel-btn-secondary inline-flex h-10 items-center rounded-xl px-4 text-sm font-medium transition-colors hover:border-white/25 hover:text-white"
            >
              View Plans
            </Link>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 gap-px bg-white/[0.08] lg:grid-cols-4">
          <div className="bg-[#0b0c10] p-5 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
              Visible Nodes
            </p>
            <p className="mt-2 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
              {nodes.length}
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              {operationalCount} operational · KVM
            </p>
          </div>

          <div className="bg-[#0b0c10] p-5 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
              In-Stock Nodes
            </p>
            <p className="mt-2 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
              {inStockCount}
              <span className="text-base font-normal text-neutral-500">
                /{nodes.length}
              </span>
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              {inStockCount > 0 ? "Accepting deploys" : "Awaiting restock"}
            </p>
          </div>

          <div className="bg-[#0b0c10] p-5 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
              OS Templates
            </p>
            <p className="mt-2 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
              {templates.length}
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Cloud-Init ready
            </p>
          </div>

          <div className="bg-[#0b0c10] p-5 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
              1-Click Apps
            </p>
            <p
              className={cn(
                "mt-2 font-mono text-2xl font-bold tracking-tight sm:text-3xl",
                appsEnabled && !isMaintenance
                  ? "text-emerald-400"
                  : "text-amber-400",
              )}
            >
              {isMaintenance
                ? "Maint."
                : appsEnabled
                  ? "Enabled"
                  : "Paused"}
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Pterodactyl &amp; Incus
            </p>
          </div>
        </div>
      </section>

      {/* Proxmox KVM Node Fleet */}
      <section aria-labelledby="nodes-grid-heading" className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
              Compute Fleet
            </p>
            <h2
              id="nodes-grid-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-white"
            >
              Proxmox KVM Nodes
            </h2>
          </div>
          <p className="font-mono text-xs text-neutral-500">
            Aggregate utilization only · zero private host metadata
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {nodes.map((node) => {
            const memPct = clampPct(node.memory_utilization_pct);
            const diskPct = clampPct(node.disk_utilization_pct);
            const regionCode = (node.location_code || "GLB").toUpperCase();

            return (
              <article
                key={node.id}
                className="flex flex-col justify-between bg-[#0b0c10] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-400">
                        {regionCode} · {node.location_name || "Global Region"}
                      </p>
                      <h3 className="mt-1 text-base font-semibold tracking-tight text-white">
                        {node.name}
                      </h3>
                    </div>

                    <span
                      className={cn(
                        "font-mono text-[11px] font-semibold uppercase",
                        node.in_stock ? "text-emerald-400" : "text-amber-400",
                      )}
                    >
                      {node.in_stock ? "In Stock" : "Full"}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-y border-white/[0.08] py-2.5">
                    <span className="font-mono text-[11px] text-neutral-500">
                      State
                    </span>
                    <NodeStatusLabel status={node.status} />
                  </div>

                  <div className="mt-4 space-y-3.5">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-neutral-400">Aggregate RAM</span>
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
                        className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
                      >
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-300",
                            utilizationBarClass(memPct),
                          )}
                          style={{ width: `${memPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-neutral-400">
                          Aggregate NVMe Disk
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
                        className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
                      >
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-300",
                            utilizationBarClass(diskPct),
                          )}
                          style={{ width: `${diskPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3.5 font-mono text-[11px]">
                  <span className="text-neutral-500">
                    {HARDWARE_SPECS.cpuModel}
                  </span>
                  {node.in_stock && node.status === "operational" ? (
                    <a
                      href={VERTEX_LINKS.panel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-400 transition-colors hover:text-blue-300"
                    >
                      Deploy
                    </a>
                  ) : (
                    <span className="text-neutral-500">Queue paused</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Core Platform Services */}
      <section aria-labelledby="core-services-heading" className="space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
            Control Plane &amp; Edge Relays
          </p>
          <h2
            id="core-services-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-white"
          >
            Core Platform Services
          </h2>
        </div>

        <div className="divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]">
          {platformServices.map((service) => {
            const isHealthy = service.state === "operational";
            const statusText =
              service.stateLabel ?? (isHealthy ? "Operational" : "Maintenance");

            return (
              <div
                key={service.id}
                className="flex flex-col gap-3 p-5 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      {service.name}
                    </h3>
                    <span className="font-mono text-xs text-neutral-500">
                      {service.endpoint}
                    </span>
                  </div>
                  <p className="max-w-2xl text-xs leading-relaxed text-neutral-400">
                    {service.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 font-mono text-xs font-medium",
                      isHealthy ? "text-emerald-400" : "text-amber-400",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        isHealthy ? "bg-emerald-400" : "bg-amber-400",
                      )}
                    />
                    <span>{statusText}</span>
                  </span>

                  {service.external ? (
                    <a
                      href={service.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="panel-btn-secondary inline-flex h-8 items-center rounded-xl px-3 text-xs font-medium text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
                    >
                      Open
                    </a>
                  ) : (
                    <Link
                      href={service.href}
                      className="panel-btn-secondary inline-flex h-8 items-center rounded-xl px-3 text-xs font-medium text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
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
        aria-labelledby="status-templates-heading"
        className="rounded-2xl border border-white/[0.08] bg-[#0b0c10] p-6"
      >
        <div className="flex flex-col gap-2 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="status-templates-heading"
              className="text-base font-semibold text-white"
            >
              Provisionable OS Templates ({templates.length})
            </h2>
            <p className="text-xs text-neutral-400">
              Verified Cloud-Init images available across active nodes.
            </p>
          </div>
          <Link
            href="/plans#templates"
            className="font-mono text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
          >
            OS policy &amp; plans
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {templates.map((tpl) => (
            <span
              key={tpl.uuid}
              className="rounded-lg border border-white/[0.08] bg-black px-3 py-1.5 font-mono text-xs text-neutral-200"
            >
              {tpl.name}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
