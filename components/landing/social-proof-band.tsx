"use client";

import {
  ArrowRight,
  Check,
  DiscordLogo,
  HardDrives,
  Pulse,
} from "@phosphor-icons/react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { useVertexCatalog } from "@/lib/catalog-client";
import { cn } from "@/lib/utils";
import { type CatalogNode, VERTEX_LINKS } from "@/lib/vertex-data";

function clampPct(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function getNodeStatusMeta(node: CatalogNode): {
  label: string;
  stockLabel: string;
  isOperational: boolean;
} {
  if (node.status === "maintenance") {
    return {
      label: "Maintenance",
      stockLabel: "Paused",
      isOperational: false,
    };
  }

  if (node.status === "full" || !node.in_stock) {
    return {
      label: "Full",
      stockLabel: "Waitlisted",
      isOperational: false,
    };
  }

  return {
    label: "Operational",
    stockLabel: "In stock",
    isOperational: true,
  };
}

function NodeSkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="h-4 w-32 animate-pulse rounded-lg bg-[#272727]" />
          <div className="h-3 w-24 animate-pulse rounded-lg bg-[#272727]" />
        </div>
        <div className="h-6 w-20 animate-pulse rounded-lg bg-[#272727]" />
      </div>
      <div className="space-y-3">
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded-lg bg-[#272727]" />
          <div className="h-2 w-full animate-pulse rounded-lg bg-[#272727]" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded-lg bg-[#272727]" />
          <div className="h-2 w-full animate-pulse rounded-lg bg-[#272727]" />
        </div>
      </div>
    </div>
  );
}

export function SocialProofBand() {
  const { data, loading } = useVertexCatalog();
  const nodes = data.nodes;
  const operationalCount = nodes.filter(
    (node) => node.status === "operational",
  ).length;

  const discordMembers =
    typeof data.meta.discord_members === "number" &&
    data.meta.discord_members > 0
      ? data.meta.discord_members
      : null;

  const discordOnline =
    typeof data.meta.discord_online === "number" &&
    data.meta.discord_online > 0
      ? data.meta.discord_online
      : null;

  return (
    <section
      id="telemetry"
      aria-labelledby="social-proof-heading"
      className="relative overflow-x-hidden bg-black py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />
      <div className="container-page relative z-10">
        <ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="caption-3 font-mono text-[#A3A3A3]">./telemetry</p>
              <h2
                id="social-proof-heading"
                className="heading-2 mt-3 text-white"
              >
                Live node telemetry and verified delivery
              </h2>
              <p className="body-3 mt-4 max-w-[65ch] text-pretty text-[#A3A3A3]">
                Real time Proxmox cluster capacity paired with automated
                Discord credential delivery.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#272727] bg-[#181818] px-3 py-2">
              <Pulse
                className="h-4 w-4 text-[#A3A3A3]"
                weight="regular"
                aria-hidden="true"
              />
              <span className="caption-3 font-mono tabular-nums text-white">
                {loading
                  ? "Checking cluster telemetry"
                  : `${operationalCount} of ${nodes.length} nodes online`}
              </span>
            </div>
          </div>

          {/* Part A: Live Node Telemetry Cards */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {loading
              ? [0, 1, 2].map((slot) => <NodeSkeletonCard key={slot} />)
              : nodes.map((node) => {
                  const memPct = clampPct(node.memory_utilization_pct);
                  const diskPct = clampPct(node.disk_utilization_pct);
                  const statusMeta = getNodeStatusMeta(node);

                  return (
                    <article
                      key={node.id}
                      className="flex flex-col justify-between gap-6 rounded-2xl border border-[#272727] bg-[#181818] p-6"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <HardDrives
                              className="h-4 w-4 shrink-0 text-[#A3A3A3]"
                              weight="regular"
                              aria-hidden="true"
                            />
                            <h3 className="truncate title-3 text-white">
                              {node.name}
                            </h3>
                          </div>
                          <p className="mt-1 caption-4 text-[#A3A3A3]">
                            {node.location_name ?? "Proxmox VE KVM node"}
                          </p>
                        </div>

                        <span className="shrink-0 rounded-lg border border-[#272727] bg-[#000000] px-2 py-1 caption-4 font-mono text-[#A3A3A3]">
                          {statusMeta.stockLabel}
                        </span>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between caption-4">
                            <span className="text-[#A3A3A3]">
                              Memory utilization
                            </span>
                            <span className="font-mono tabular-nums text-white">
                              {memPct}%
                            </span>
                          </div>
                          <div className="mt-2 h-2 w-full overflow-hidden rounded-lg bg-[#313131]">
                            <div
                              className="h-full rounded-lg bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                              style={{ width: `${memPct}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between caption-4">
                            <span className="text-[#A3A3A3]">
                              NVMe disk utilization
                            </span>
                            <span className="font-mono tabular-nums text-white">
                              {diskPct}%
                            </span>
                          </div>
                          <div className="mt-2 h-2 w-full overflow-hidden rounded-lg bg-[#313131]">
                            <div
                              className="h-full rounded-lg bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                              style={{ width: `${diskPct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#272727] pt-4 caption-4">
                        <span className="text-[#A3A3A3]">Status</span>
                        <span className="inline-flex items-center gap-2 font-mono text-white">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              statusMeta.isOperational
                                ? "bg-[#10B981]"
                                : "bg-[#A3A3A3]",
                            )}
                          />
                          <span>{statusMeta.label}</span>
                        </span>
                      </div>
                    </article>
                  );
                })}
          </div>

          {/* Part B: Live Discord Stats Card + Native Monochrome Discord DM Readout */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Live Discord Community Card */}
            <div className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[#272727] bg-[#181818] p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex items-center gap-2">
                  <DiscordLogo
                    className="h-4 w-4 text-[#A3A3A3]"
                    weight="regular"
                    aria-hidden="true"
                  />
                  <span className="caption-3 font-mono text-[#A3A3A3]">
                    discord.gg/freevps
                  </span>
                </div>

                <h3 className="title-1 mt-3 text-white">
                  Verified in Discord, delivered in seconds
                </h3>

                {loading ? (
                  <div
                    aria-hidden="true"
                    className="mt-4 h-10 w-56 animate-pulse rounded-lg bg-[#272727]"
                  />
                ) : discordMembers !== null ? (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <div className="rounded-lg border border-[#272727] bg-[#000000] px-3 py-2 caption-1 font-mono tabular-nums text-white">
                      {discordMembers.toLocaleString("en-US")} members
                    </div>
                    {discordOnline !== null && (
                      <div className="inline-flex items-center gap-2 rounded-lg border border-[#272727] bg-[#000000] px-3 py-2 caption-2 font-mono tabular-nums text-white">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                        />
                        <span>
                          {discordOnline.toLocaleString("en-US")} online now
                        </span>
                      </div>
                    )}
                  </div>
                ) : null}

                <p className="body-4 mt-4 max-w-[65ch] text-pretty text-[#A3A3A3]">
                  Connect your Discord account to claim BOLTs, deploy over QEMU
                  Guest Agent, and receive direct bot confirmations when
                  Pterodactyl Panel and Wings come online.
                </p>

                <ul className="mt-4 space-y-2">
                  <li className="flex items-center gap-2 body-5 text-white">
                    <Check
                      className="h-4 w-4 shrink-0 text-[#10B981]"
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span>
                      Automatic Discord DM credentials after one click setup
                    </span>
                  </li>
                  <li className="flex items-center gap-2 body-5 text-white">
                    <Check
                      className="h-4 w-4 shrink-0 text-[#10B981]"
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span>
                      24/7 Eon AI troubleshooting and staff ticket support
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href={VERTEX_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-btn-secondary button-md inline-flex items-center gap-2 rounded-lg px-3 py-2 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#313131] hover:bg-[#1F1F1F] active:scale-[0.98]"
                >
                  <span>Join Discord community</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#A3A3A3]"
                    weight="regular"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Native Monochrome Discord DM Deployment Readout */}
            <div className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6 sm:p-8 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="title-4 text-white">
                  Discord DM deployment readout
                </span>
                <span className="caption-4 font-mono text-[#A3A3A3]">
                  Panel &amp; Wings credentials
                </span>
              </div>

              <div className="rounded-2xl border border-[#272727] bg-[#000000] p-4">
                {/* Bot Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#272727] pb-3">
                  <div className="flex items-center gap-2">
                    <DiscordLogo
                      className="h-4 w-4 text-white"
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="title-4 text-white">Vertex Bot</span>
                    <span className="caption-4 rounded-lg border border-[#272727] bg-[#181818] px-2 py-0.5 font-mono text-[#A3A3A3]">
                      Verified bot
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-2 caption-4 font-mono text-[#A3A3A3]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                    />
                    <span>Delivered</span>
                  </span>
                </div>

                {/* Structured Embed Readout */}
                <div className="mt-4 rounded-lg border border-[#272727] bg-[#181818] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="title-4 text-white">
                      Pterodactyl Panel &amp; Wings online
                    </span>
                    <span className="caption-4 font-mono tabular-nums text-[#A3A3A3]">
                      QEMU Guest Agent
                    </span>
                  </div>

                  <dl className="mt-4 space-y-2 border-t border-[#272727] pt-3 caption-4 font-mono tabular-nums">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <dt className="text-[#A3A3A3]">Cluster node</dt>
                      <dd className="text-white">Node DE-1 · Frankfurt</dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <dt className="text-[#A3A3A3]">Panel URL</dt>
                      <dd className="break-all text-white">
                        https://panel.yourdomain.com
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <dt className="text-[#A3A3A3]">Wings endpoint</dt>
                      <dd className="break-all text-white">
                        https://node1.yourdomain.com
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <dt className="text-[#A3A3A3]">Tunnel routes</dt>
                      <dd className="text-[#A3A3A3]">
                        localhost:80 · localhost:8080
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <dt className="text-[#A3A3A3]">Admin account</dt>
                      <dd className="text-white">admin@yourdomain.com</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <p className="caption-2 max-w-[65ch] text-pretty text-[#A3A3A3]">
                Sent directly to your linked Discord DM once automated
                Cloudflare Tunnel routing and Pterodactyl bootstrap finish.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
