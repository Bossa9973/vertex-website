"use client";

import {
  ArrowRight,
  CheckCircle,
  DiscordLogo,
  HardDrives,
  Pulse,
} from "@phosphor-icons/react";
import Image from "next/image";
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
  badgeClass: string;
  barClass: string;
} {
  if (node.status === "maintenance") {
    return {
      label: "Maintenance",
      stockLabel: "Paused",
      badgeClass: "border-amber-400/30 bg-amber-500/10 text-amber-300",
      barClass: "bg-amber-400",
    };
  }

  if (node.status === "full" || !node.in_stock) {
    return {
      label: "Full",
      stockLabel: "Waitlisted",
      badgeClass: "border-white/[0.12] bg-white/[0.04] text-neutral-300",
      barClass: "bg-neutral-400",
    };
  }

  return {
    label: "Operational",
    stockLabel: "In stock",
    badgeClass: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
    barClass: "bg-blue-500",
  };
}

function NodeSkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#090b10]/90 p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="h-4 w-32 animate-pulse rounded-lg bg-white/[0.08]" />
          <div className="h-3 w-24 animate-pulse rounded-lg bg-white/[0.05]" />
        </div>
        <div className="h-6 w-20 animate-pulse rounded-lg bg-white/[0.06]" />
      </div>
      <div className="space-y-3">
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded-lg bg-white/[0.05]" />
          <div className="h-2 w-full animate-pulse rounded-lg bg-white/[0.08]" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded-lg bg-white/[0.05]" />
          <div className="h-2 w-full animate-pulse rounded-lg bg-white/[0.08]" />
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
      aria-labelledby="social-proof-heading"
      className="relative overflow-hidden bg-[#06070a] py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 opacity-[0.035]"
      />
      <div className="container-page relative z-10">
        <ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2
                id="social-proof-heading"
                className="heading-2 text-white"
              >
                Live node telemetry and verified delivery
              </h2>
              <p className="mt-3 body-3 text-neutral-400">
                Real time Proxmox cluster capacity paired with automated
                Discord credential delivery.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/[0.1] bg-[#090b10] px-3 py-2">
              <Pulse
                className="h-4 w-4 text-emerald-400"
                aria-hidden="true"
              />
              <span className="caption-3 font-mono tabular-nums text-neutral-200">
                {loading
                  ? "Checking cluster telemetry"
                  : `${operationalCount} of ${nodes.length} nodes online`}
              </span>
            </div>
          </div>

          {/* Part A: Live Proxmox Node Telemetry Cards */}
          <div className="panel-surface mt-8 rounded-2xl p-2">
            <div className="grid gap-2 md:grid-cols-3">
              {loading
                ? [0, 1, 2].map((slot) => <NodeSkeletonCard key={slot} />)
                : nodes.map((node) => {
                    const memPct = clampPct(node.memory_utilization_pct);
                    const diskPct = clampPct(node.disk_utilization_pct);
                    const statusMeta = getNodeStatusMeta(node);

                    return (
                      <article
                        key={node.id}
                        className="flex flex-col justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#090b10]/90 p-6"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <HardDrives
                                className="h-4 w-4 shrink-0 text-blue-400"
                                aria-hidden="true"
                              />
                              <h3 className="truncate title-3 text-white">
                                {node.name}
                              </h3>
                            </div>
                            <p className="mt-1 caption-4 text-neutral-400">
                              {node.location_name ?? "Proxmox VE KVM node"}
                            </p>
                          </div>

                          <span
                            className={cn(
                              "shrink-0 rounded-lg border px-2 py-1 caption-4 font-mono",
                              statusMeta.badgeClass,
                            )}
                          >
                            {statusMeta.stockLabel}
                          </span>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <div className="flex items-center justify-between caption-4">
                              <span className="text-neutral-400">
                                Memory utilization
                              </span>
                              <span className="font-mono tabular-nums text-white">
                                {memPct}%
                              </span>
                            </div>
                            <div className="mt-2 h-2 w-full overflow-hidden rounded-lg bg-white/[0.08]">
                              <div
                                className={cn(
                                  "h-full rounded-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                                  statusMeta.barClass,
                                )}
                                style={{ width: `${memPct}%` }}
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between caption-4">
                              <span className="text-neutral-400">
                                NVMe disk utilization
                              </span>
                              <span className="font-mono tabular-nums text-white">
                                {diskPct}%
                              </span>
                            </div>
                            <div className="mt-2 h-2 w-full overflow-hidden rounded-lg bg-white/[0.08]">
                              <div
                                className={cn(
                                  "h-full rounded-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                                  statusMeta.barClass,
                                )}
                                style={{ width: `${diskPct}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 caption-4 text-neutral-400">
                          <span>Status</span>
                          <span className="font-mono text-neutral-200">
                            {statusMeta.label}
                          </span>
                        </div>
                      </article>
                    );
                  })}
            </div>
          </div>

          {/* Part B: Verified Community & Discord Bot Deployment Proof Strip */}
          <div className="panel-surface mt-6 rounded-2xl p-2">
            <div className="grid gap-2 lg:grid-cols-[0.95fr_1.05fr]">
              {/* Community Card */}
              <div className="flex flex-col justify-between gap-6 rounded-lg border border-white/[0.08] bg-[#090b10]/90 p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <DiscordLogo
                      className="h-4 w-4 text-[#5865f2]"
                      aria-hidden="true"
                    />
                    <span className="caption-3 font-mono text-neutral-400">
                      Community &amp; Discord bot automation
                    </span>
                  </div>

                  <h3 className="mt-3 title-1 text-white">
                    Verified in Discord, delivered in seconds
                  </h3>

                  {loading ? (
                    <div
                      aria-hidden="true"
                      className="mt-4 h-10 w-56 animate-pulse rounded-lg bg-white/[0.06]"
                    />
                  ) : discordMembers !== null ? (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <div className="rounded-lg border border-white/[0.1] bg-black/50 px-3 py-2 font-mono caption-1 tabular-nums text-white">
                        {discordMembers.toLocaleString("en-US")} members
                      </div>
                      {discordOnline !== null && (
                        <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-3 py-2 font-mono caption-2 tabular-nums text-emerald-300">
                          {discordOnline.toLocaleString("en-US")} online now
                        </div>
                      )}
                    </div>
                  ) : null}

                  <p className="mt-4 body-4 text-neutral-400">
                    Connect your Discord account to claim BOLTs, deploy over
                    QEMU Guest Agent, and receive direct bot confirmations when
                    Pterodactyl Panel and Wings come online.
                  </p>

                  <ul className="mt-4 space-y-2">
                    <li className="flex items-center gap-2 body-5 text-neutral-300">
                      <CheckCircle
                        className="h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>
                        Automatic Discord DM credentials after one click setup
                      </span>
                    </li>
                    <li className="flex items-center gap-2 body-5 text-neutral-300">
                      <CheckCircle
                        className="h-4 w-4 shrink-0 text-emerald-400"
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
                    className="panel-btn-secondary inline-flex items-center gap-2 rounded-lg px-3 py-2 button-md transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/25 hover:text-white active:scale-[0.98]"
                  >
                    <span>Join Discord community</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Real Discord DM Deployment Proof Screenshot */}
              <div className="flex flex-col justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#090b10]/90 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="title-4 text-white">
                    Live Pterodactyl Discord DM proof
                  </span>
                  <span className="caption-4 font-mono text-neutral-400">
                    Panel &amp; Wings credentials
                  </span>
                </div>

                <div className="overflow-hidden rounded-lg border border-white/[0.1] bg-black">
                  <Image
                    src="/images/guides/pterodactyl/discord-dm-ready.png"
                    alt="Verified Discord DM sent by the Vertex bot delivering Pterodactyl Panel and Wings admin credentials"
                    width={679}
                    height={420}
                    className="h-auto w-full object-cover"
                  />
                </div>

                <p className="caption-2 text-neutral-400">
                  Actual Vertex Discord bot message confirming automated
                  Cloudflare Tunnel routing and admin credentials on a fresh
                  KVM deployment.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
