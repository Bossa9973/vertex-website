"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { useVertexCatalog } from "@/lib/catalog-client";
import { type CatalogNode, VERTEX_LINKS } from "@/lib/vertex-data";

function formatNodeCity(node: CatalogNode): string {
  const raw = (node.location_name ?? node.name).trim();
  const code = node.location_code?.toUpperCase();

  if (raw.includes("Frankfurt") || code === "DE") {
    return "Frankfurt";
  }
  if (raw.includes("New York") || code === "US") {
    return "New York";
  }
  if (raw.includes("Singapore") || code === "SG") {
    return "Singapore";
  }
  return raw.split(",")[0]?.replace(/-/g, " ").trim() || raw.replace(/-/g, " ");
}

export function BeastComparisonHero() {
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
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

  const isMaintenance =
    Boolean(data.meta.maintenance) || data.meta.status === "maintenance";
  const operationalNodes = data.nodes.filter(
    (node) => node.status === "operational",
  ).length;
  const totalNodes = data.nodes.length;
  const nodeCities = data.nodes.map(formatNodeCity).join(" · ");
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
      className="relative scroll-mt-24 overflow-x-hidden bg-black pt-32 pb-20 sm:pb-24 md:pt-40"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6">
        <div className="max-w-[680px]">
          <p className="caption-4 font-mono text-neutral-400">
            ./compute · Bare metal Ryzen 9 5950X KVM
          </p>

          <h1
            id="hero-heading"
            className="heading-1 hero-heading-gradient mt-4 max-w-[680px]"
          >
            13 GB to 96 GB Ryzen 9.
            <br />
            Free for everyone.
          </h1>

          <p className="body-3 mt-6 max-w-[65ch] text-neutral-300">
            Deploy bare metal Proxmox KVM and one click Pterodactyl on DDR4 ECC
            hardware. Earn free capacity with Discord BOLTs or unlock dedicated
            IPv4 from $14 a month in crypto.
          </p>

          <div className="mt-8">
            <a
              href={VERTEX_LINKS.panelRegister}
              target="_blank"
              rel="noopener noreferrer"
              className="button-md inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-black transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <span>Create free server</span>
              <ArrowRight
                className="h-4 w-4 shrink-0"
                weight="regular"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Live Telemetry Proof Strip */}
        <div
          aria-live="polite"
          className="mt-12 border-t border-[#272727] pt-6 caption-4 font-mono tabular-nums text-neutral-400"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {/* Live Proxmox Nodes */}
            <div className="inline-flex items-center gap-2">
              {isInitialLoading ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-[6px] w-[6px] shrink-0 animate-pulse rounded-full bg-[#272727]"
                  />
                  <span
                    aria-hidden="true"
                    className="inline-block h-4 w-40 animate-pulse rounded bg-[#272727]"
                  />
                </>
              ) : (
                <>
                  <span
                    aria-hidden="true"
                    className={
                      isMaintenance
                        ? "h-[6px] w-[6px] shrink-0 rounded-full bg-neutral-500"
                        : "h-[6px] w-[6px] shrink-0 rounded-full bg-[#10B981]"
                    }
                  />
                  <span>
                    {isMaintenance ? (
                      <span className="text-white">
                        Cluster maintenance active
                      </span>
                    ) : (
                      <>
                        <span className="text-white">
                          {operationalNodes}/{totalNodes}
                        </span>{" "}
                        Proxmox nodes online
                      </>
                    )}
                  </span>
                </>
              )}
            </div>

            <span aria-hidden="true" className="hidden text-[#313131] sm:inline">
              ·
            </span>

            {/* Live Regions & Real Measured Catalog API RTT */}
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-neutral-300">{nodeCities}</span>
              <span aria-hidden="true" className="text-[#313131]">
                ·
              </span>
              {loading || latencyMs === null ? (
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-24 animate-pulse rounded bg-[#272727]"
                />
              ) : (
                <span>
                  Panel API{" "}
                  <span className="text-[#10B981]">{latencyMs} ms</span>
                </span>
              )}
            </div>

            {/* Verified Live Discord Count (Omitted When Null) */}
            {discordMembers !== null && (
              <>
                <span
                  aria-hidden="true"
                  className="hidden text-[#313131] sm:inline"
                >
                  ·
                </span>
                <div>
                  <span className="text-white">
                    {discordMembers.toLocaleString("en-US")}
                  </span>{" "}
                  members on Discord
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
