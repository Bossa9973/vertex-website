"use client";

import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Blocks,
  Bot,
  CheckCircle2,
  Clock,
  Cpu,
  Globe,
  HardDrive,
  Layers,
  LayoutDashboard,
  MemoryStick,
  RefreshCw,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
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
  if (pct >= 90) return "bg-danger";
  if (pct >= 75) return "bg-warning";
  return "bg-accent";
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

function NodeStatusPill({ status }: { status: CatalogNode["status"] }) {
  if (status === "maintenance") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-capsule border border-warning/35 bg-bolts-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-warning">
        <Wrench className="h-3 w-3" aria-hidden="true" />
        <span>Maintenance</span>
      </span>
    );
  }
  if (status === "full") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-capsule border border-warning/30 bg-bolts-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-warning">
        <span className="h-1.5 w-1.5 rounded-full bg-warning" aria-hidden="true" />
        <span>At Capacity</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-capsule border border-success/30 bg-success-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-success">
      <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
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
        "Client dashboard, OAuth sign-in, BOLTs ledger, Proxmox KVM lifecycle & noVNC console.",
      icon: LayoutDashboard,
      state: isMaintenance ? ("maintenance" as const) : ("operational" as const),
      href: VERTEX_LINKS.panel,
      external: true,
    },
    {
      id: "ssh-relay",
      name: "Reverse SSH Relay",
      endpoint: VERTEX_LINKS.sshHost,
      description:
        "Zero-IPv4 sish reverse SSH gateway with tmate, sshx, and browser noVNC console fallbacks.",
      icon: Terminal,
      state: isMaintenance ? ("maintenance" as const) : ("operational" as const),
      href: "/apps#zero-ipv4-ssh",
      external: false,
    },
    {
      id: "app-provisioner",
      name: "1-Click App Provisioner (Pterodactyl / Incus)",
      endpoint: "QEMU Guest Agent · Cloudflare Tunnels",
      description:
        "Automated zero-SSH installers for Pterodactyl Panel + Wings and Incus VPS Discord Bot + VMGuard.",
      icon: Blocks,
      state:
        isMaintenance || !appsEnabled
          ? ("maintenance" as const)
          : ("operational" as const),
      stateLabel:
        !appsEnabled && !isMaintenance ? "Paused" : undefined,
      href: "/apps",
      external: false,
    },
    {
      id: "eon-ai",
      name: "Eon 24/7 AI Support",
      endpoint: "discord.gg/freevps · Eon CLI",
      description:
        "24/7 Discord AI troubleshooting assistant, automated ticket auditing, and Eon CLI OAuth device gateway.",
      icon: Bot,
      state: "operational" as const,
      href: VERTEX_LINKS.discord,
      external: true,
    },
  ];

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Telemetry Source + Refresh Control Strip */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-capsule border px-3 py-1.5 font-mono text-[11px] font-semibold",
              source === "live"
                ? "border-success/30 bg-success-soft text-success"
                : "border-line-strong bg-plate text-muted",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-2 w-2 rounded-full",
                source === "live" ? "bg-success" : "bg-faint",
              )}
            />
            <span>
              {source === "live"
                ? "Live from Vertex Panel"
                : "Standard Telemetry Fallback"}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-capsule border border-line bg-plate px-3 py-1.5 font-mono text-[11px] text-muted">
            <Clock className="h-3 w-3 text-faint" aria-hidden="true" />
            <span className="tabular-nums">
              Updated: {formatUpdatedTimestamp(lastUpdatedAt)}
            </span>
          </span>

          <span className="hidden items-center gap-1.5 rounded-capsule border border-line bg-plate px-3 py-1.5 font-mono text-[11px] text-faint md:inline-flex">
            <Activity className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>Auto-poll 60s</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
          className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-capsule border border-line-strong bg-plate px-4 font-mono text-xs font-semibold text-text transition-colors hover:bg-surface disabled:cursor-wait disabled:opacity-65 sm:self-auto"
        >
          <RefreshCw
            className={cn("h-3.5 w-3.5 text-accent", loading && "animate-spin")}
            aria-hidden="true"
          />
          <span>{loading ? "Refreshing telemetry..." : "Refresh telemetry"}</span>
        </button>
      </div>

      {/* Overall System Banner */}
      <section
        aria-label="Overall Platform Status"
        className={cn(
          "relative overflow-hidden rounded-panel border p-6 sm:p-8",
          isMaintenance
            ? "border-warning/40 bg-bolts-soft/65"
            : "border-success/35 bg-plate",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-35 blur-3xl"
          style={{
            background: isMaintenance
              ? "var(--v-glow-secondary)"
              : "var(--v-glow-primary)",
          }}
        />

        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span
              className={cn(
                "mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-control border",
                isMaintenance
                  ? "border-warning/40 bg-plate text-warning"
                  : "border-success/35 bg-success-soft text-success",
              )}
            >
              {isMaintenance ? (
                <AlertTriangle className="h-6 w-6" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              )}
            </span>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                  {isMaintenance
                    ? "Maintenance Mode Active"
                    : "All Systems Operational"}
                </h2>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-capsule px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase",
                    isMaintenance
                      ? "bg-plate text-warning"
                      : "bg-success-soft text-success",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      isMaintenance ? "bg-warning" : "bg-success",
                    )}
                  />
                  <span>{data.meta.status}</span>
                </span>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-muted">
                {isMaintenance
                  ? "Vertex Panel is currently performing scheduled maintenance. Existing workloads remain protected; check Discord for live maintenance updates."
                  : `${operationalCount} of ${nodes.length} Proxmox VE KVM compute nodes are reporting healthy, with ${inStockCount} ${inStockCount === 1 ? "node" : "nodes"} actively accepting new deployments.`}
              </p>
              {source === "fallback" && error && (
                <p className="font-mono text-[11px] text-faint">
                  Live catalog endpoint unreachable ({error}) — displaying verified
                  standard telemetry snapshot.
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a
              href={VERTEX_LINKS.panel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-capsule bg-accent px-5 text-xs font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--v-glow-primary)] transition-all hover:brightness-110 sm:text-sm"
            >
              <span>Open Panel</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/plans"
              className="inline-flex h-10 items-center gap-1.5 rounded-capsule border border-line-strong bg-surface px-4 text-xs font-semibold text-text transition-colors hover:bg-raised sm:text-sm"
            >
              <span>View VPS Plans</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Summary Stat Tiles */}
      <section aria-label="Infrastructure Telemetry Summary">
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          <div className="plate-card p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-faint uppercase">
                Visible Nodes
              </span>
              <Server className="h-4 w-4 text-accent" aria-hidden="true" />
            </div>
            <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-text tabular-nums">
              {nodes.length}
            </p>
            <p className="mt-1 text-xs text-muted">
              {operationalCount} operational · Proxmox KVM
            </p>
          </div>

          <div className="plate-card p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-faint uppercase">
                In-Stock Nodes
              </span>
              <Globe className="h-4 w-4 text-success" aria-hidden="true" />
            </div>
            <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-text tabular-nums">
              {inStockCount}
              <span className="text-base font-normal text-faint">
                /{nodes.length}
              </span>
            </p>
            <p className="mt-1 text-xs text-muted">
              {inStockCount > 0
                ? "Accepting instant deployments"
                : "Currently awaiting restock"}
            </p>
          </div>

          <div className="plate-card p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-faint uppercase">
                Active OS Templates
              </span>
              <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
            </div>
            <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-text tabular-nums">
              {templates.length}
            </p>
            <p className="mt-1 text-xs text-muted">
              Cloud-Init images ready
            </p>
          </div>

          <div className="plate-card p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-faint uppercase">
                1-Click Apps
              </span>
              <Blocks
                className={cn(
                  "h-4 w-4",
                  appsEnabled && !isMaintenance ? "text-success" : "text-warning",
                )}
                aria-hidden="true"
              />
            </div>
            <p
              className={cn(
                "mt-3 font-mono text-2xl font-bold tracking-tight sm:text-3xl",
                appsEnabled && !isMaintenance ? "text-success" : "text-warning",
              )}
            >
              {isMaintenance
                ? "Maint."
                : appsEnabled
                  ? "Enabled"
                  : "Paused"}
            </p>
            <p className="mt-1 text-xs text-muted">
              Pterodactyl &amp; Incus Bot
            </p>
          </div>
        </div>
      </section>

      {/* Node & Region Grid */}
      <section
        aria-labelledby="nodes-grid-heading"
        className="space-y-5"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
              Compute Regions &amp; Capacity
            </p>
            <h2
              id="nodes-grid-heading"
              className="text-2xl font-semibold tracking-tight text-text sm:text-3xl"
            >
              Proxmox KVM Node Fleet
            </h2>
          </div>
          <p className="font-mono text-xs text-faint">
            Aggregate utilization only · zero private host metadata exposed
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {nodes.map((node) => {
            const memPct = clampPct(node.memory_utilization_pct);
            const diskPct = clampPct(node.disk_utilization_pct);
            const regionCode = (node.location_code || "GLB").toUpperCase();

            return (
              <article
                key={node.id}
                className="plate-card flex flex-col justify-between p-5 transition-colors hover:border-line-strong sm:p-6"
              >
                <div>
                  {/* Node Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-row border border-line-strong bg-surface font-mono text-xs font-bold tracking-wider text-accent">
                        {regionCode}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold tracking-tight text-text">
                          {node.name}
                        </h3>
                        <p className="text-xs text-muted">
                          {node.location_name || "Global KVM Region"}
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center rounded-capsule border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase",
                        node.in_stock
                          ? "border-success/30 bg-success-soft text-success"
                          : "border-warning/35 bg-bolts-soft text-warning",
                      )}
                    >
                      {node.in_stock ? "In Stock" : "Full"}
                    </span>
                  </div>

                  {/* Status Pill Row */}
                  <div className="mt-4 flex items-center justify-between border-y border-line py-2.5">
                    <span className="font-mono text-[11px] text-faint">
                      Node State
                    </span>
                    <NodeStatusPill status={node.status} />
                  </div>

                  {/* Utilization Bars */}
                  <div className="mt-4 space-y-4">
                    {/* RAM Utilization */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium text-muted">
                          <MemoryStick
                            className="h-3.5 w-3.5 text-accent"
                            aria-hidden="true"
                          />
                          <span>Aggregate RAM</span>
                        </span>
                        <span className="font-mono font-semibold text-text tabular-nums">
                          {memPct}%
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-valuenow={memPct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${node.name} RAM utilization`}
                        className="h-2 w-full overflow-hidden rounded-capsule bg-surface"
                      >
                        <div
                          className={cn(
                            "h-full rounded-capsule transition-all duration-300",
                            utilizationBarClass(memPct),
                          )}
                          style={{ width: `${memPct}%` }}
                        />
                      </div>
                    </div>

                    {/* Disk Utilization */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium text-muted">
                          <HardDrive
                            className="h-3.5 w-3.5 text-accent"
                            aria-hidden="true"
                          />
                          <span>Aggregate NVMe Disk</span>
                        </span>
                        <span className="font-mono font-semibold text-text tabular-nums">
                          {diskPct}%
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-valuenow={diskPct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${node.name} Disk utilization`}
                        className="h-2 w-full overflow-hidden rounded-capsule bg-surface"
                      >
                        <div
                          className={cn(
                            "h-full rounded-capsule transition-all duration-300",
                            utilizationBarClass(diskPct),
                          )}
                          style={{ width: `${diskPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-faint">
                    <Cpu className="h-3 w-3 text-accent" aria-hidden="true" />
                    <span>{HARDWARE_SPECS.cpuModel}</span>
                  </span>

                  {node.in_stock && node.status === "operational" ? (
                    <a
                      href={VERTEX_LINKS.panel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-accent hover:underline"
                    >
                      <span>Deploy</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-faint">
                      Queue paused
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Core Platform Services List */}
      <section
        aria-labelledby="core-services-heading"
        className="space-y-5"
      >
        <div className="space-y-1">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
            Control Plane &amp; Edge Relays
          </p>
          <h2
            id="core-services-heading"
            className="text-2xl font-semibold tracking-tight text-text sm:text-3xl"
          >
            Core Platform Services
          </h2>
        </div>

        <div className="plate-card divide-y divide-line overflow-hidden">
          {platformServices.map((service) => {
            const Icon = service.icon;
            const isHealthy = service.state === "operational";
            const badgeText =
              service.stateLabel ??
              (isHealthy ? "Operational" : "Maintenance");

            return (
              <div
                key={service.id}
                className="flex flex-col gap-4 p-5 transition-colors hover:bg-surface/40 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-row border border-line bg-surface text-accent">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-text sm:text-base">
                        {service.name}
                      </h3>
                      <span className="rounded-inset border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">
                        {service.endpoint}
                      </span>
                    </div>
                    <p className="max-w-2xl text-xs leading-relaxed text-muted sm:text-[13px]">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-capsule border px-3 py-1 font-mono text-[11px] font-semibold",
                      isHealthy
                        ? "border-success/30 bg-success-soft text-success"
                        : "border-warning/35 bg-bolts-soft text-warning",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        isHealthy ? "bg-success" : "bg-warning",
                      )}
                    />
                    <span>{badgeText}</span>
                  </span>

                  {service.external ? (
                    <a
                      href={service.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${service.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-capsule border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-text"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={service.href}
                      aria-label={`View ${service.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-capsule border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-text"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Active OS Templates Strip */}
      <section
        aria-labelledby="status-templates-heading"
        className="plate-card p-5 sm:p-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="status-templates-heading"
              className="text-base font-semibold text-text"
            >
              Provisionable OS Templates ({templates.length})
            </h2>
            <p className="text-xs text-muted">
              Verified Cloud-Init templates available across active nodes.
            </p>
          </div>
          <Link
            href="/plans#templates"
            className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent hover:underline"
          >
            <span>OS policy &amp; plans</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {templates.map((tpl) => (
            <span
              key={tpl.uuid}
              className="inline-flex items-center gap-1.5 rounded-row border border-line bg-surface px-3 py-1.5 font-mono text-xs text-text"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-success"
              />
              <span>{tpl.name}</span>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
