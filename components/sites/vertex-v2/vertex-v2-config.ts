import type { CatalogNode } from "@/lib/vertex-data";

export interface VxTickerItem {
  id: string;
  text: string;
  href: string;
  external?: boolean;
}

export interface VxNodeDisplaySpec {
  isoCode: string;
  regionLabel: string;
  cpuModel: string;
  uplink: string;
}

export interface VxResellerEstimatorDefaults {
  wholesaleBaselineUsd: number;
  brand: {
    defaultActiveClients: number;
    minClients: number;
    maxClients: number;
    clientStep: number;
    defaultMarkupPct: number;
    minMarkupPct: number;
    maxMarkupPct: number;
    markupStep: number;
  };
  commission: {
    defaultReferredPartners: number;
    minPartners: number;
    maxPartners: number;
    defaultAvgMonthlyProfitUsd: number;
    minProfitUsd: number;
    maxProfitUsd: number;
    profitStepUsd: number;
    rate: number;
  };
}

export interface VxAdminHydratableConfig {
  announcements: readonly VxTickerItem[];
  nodeSpecsByCode: Record<string, VxNodeDisplaySpec>;
  fallbackNodes: readonly CatalogNode[];
  resellerEstimator: VxResellerEstimatorDefaults;
}

/**
 * Single typed config object for ticker copy, bare-metal node display specs,
 * and reseller estimator defaults. Can be hydrated directly from an admin
 * dashboard API response without modifying layout components.
 */
export const VERTEX_V2_CONFIG: VxAdminHydratableConfig = {
  announcements: [
    {
      id: "nodes-online",
      text: "DE-FRA-01 / US-NYC-01 / IN-BOM-01 — AMD RYZEN 9 5950X KVM NODES ONLINE",
      href: "/vertex/status",
      external: false,
    },
    {
      id: "ptero-tunnel",
      text: "1-CLICK PTERODACTYL PANEL + WINGS OVER CLOUDFLARE TUNNEL — ZERO IPV4 REQUIRED",
      href: "/vertex/guides#pterodactyl",
      external: false,
    },
    {
      id: "reseller-zero",
      text: "WHITE-LABEL KVM RESELLER INFRASTRUCTURE — $0 UPFRONT DEPOSIT / UP TO 30% MARKUP",
      href: "/vertex/resellers",
      external: false,
    },
  ],
  nodeSpecsByCode: {
    DE: {
      isoCode: "DE-FRA-01",
      regionLabel: "Frankfurt, DE",
      cpuModel: "AMD Ryzen 9 5950X",
      uplink: "10 Gbps",
    },
    US: {
      isoCode: "US-NYC-01",
      regionLabel: "New York, US",
      cpuModel: "AMD Ryzen 9 5950X",
      uplink: "10 Gbps",
    },
    IN: {
      isoCode: "IN-BOM-01",
      regionLabel: "Mumbai, IN",
      cpuModel: "AMD Ryzen 9 5950X",
      uplink: "10 Gbps",
    },
    SG: {
      isoCode: "IN-BOM-01",
      regionLabel: "Mumbai, IN",
      cpuModel: "AMD Ryzen 9 5950X",
      uplink: "10 Gbps",
    },
  },
  fallbackNodes: [
    {
      id: 1,
      name: "Node DE 1 · Frankfurt",
      location_code: "DE",
      location_name: "Frankfurt, Germany",
      memory_utilization_pct: 64,
      disk_utilization_pct: 52,
      in_stock: true,
      status: "operational",
    },
    {
      id: 2,
      name: "Node US 1 · New York",
      location_code: "US",
      location_name: "New York, USA",
      memory_utilization_pct: 58,
      disk_utilization_pct: 47,
      in_stock: true,
      status: "operational",
    },
    {
      id: 3,
      name: "Node IN 1 · Mumbai",
      location_code: "IN",
      location_name: "Mumbai, India",
      memory_utilization_pct: 71,
      disk_utilization_pct: 61,
      in_stock: true,
      status: "operational",
    },
  ],
  resellerEstimator: {
    wholesaleBaselineUsd: 26,
    brand: {
      defaultActiveClients: 25,
      minClients: 5,
      maxClients: 120,
      clientStep: 5,
      defaultMarkupPct: 25,
      minMarkupPct: 10,
      maxMarkupPct: 30,
      markupStep: 5,
    },
    commission: {
      defaultReferredPartners: 5,
      minPartners: 1,
      maxPartners: 25,
      defaultAvgMonthlyProfitUsd: 800,
      minProfitUsd: 200,
      maxProfitUsd: 4000,
      profitStepUsd: 100,
      rate: 0.1,
    },
  },
};

export function resolveNodeIsoCode(
  node: Pick<CatalogNode, "location_code" | "location_name" | "id">,
  config: VxAdminHydratableConfig = VERTEX_V2_CONFIG,
): string {
  const code = (node.location_code ?? "").trim().toUpperCase();
  if (code && config.nodeSpecsByCode[code]) {
    return config.nodeSpecsByCode[code].isoCode;
  }
  if (code.includes("-")) return code;
  const suffix = String(node.id || 1).padStart(2, "0");
  return `${code || "DE"}-LOC-${suffix}`;
}

export function resolveNodeRegionLabel(
  node: Pick<CatalogNode, "location_code" | "location_name">,
  config: VxAdminHydratableConfig = VERTEX_V2_CONFIG,
): string {
  const code = (node.location_code ?? "").trim().toUpperCase();
  if (code && config.nodeSpecsByCode[code]) {
    return config.nodeSpecsByCode[code].regionLabel;
  }
  return node.location_name ?? code ?? "Bare-Metal Node";
}
