import { NextResponse } from "next/server";
import {
  FALLBACK_CATALOG,
  VERTEX_LINKS,
  type VertexCatalogResponse,
} from "@/lib/vertex-data";

export const dynamic = "force-dynamic";

const UPSTREAM_TIMEOUT_MS = 4000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isValidCatalogPayload(payload: unknown): payload is VertexCatalogResponse {
  if (!isRecord(payload)) return false;
  return (
    Array.isArray(payload.platform_plans) &&
    Array.isArray(payload.paid_plans) &&
    Array.isArray(payload.nodes) &&
    Array.isArray(payload.templates) &&
    isRecord(payload.meta)
  );
}

export async function GET() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const response = await fetch(VERTEX_LINKS.catalogApi, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      return NextResponse.json(
        { source: "fallback" as const, ...FALLBACK_CATALOG },
        { status: 200, headers: { "Cache-Control": "no-store" } },
      );
    }

    const json: unknown = await response.json();
    if (!isValidCatalogPayload(json)) {
      return NextResponse.json(
        { source: "fallback" as const, ...FALLBACK_CATALOG },
        { status: 200, headers: { "Cache-Control": "no-store" } },
      );
    }

    const merged: VertexCatalogResponse = {
      platform_plans:
        json.platform_plans.length > 0
          ? json.platform_plans
          : FALLBACK_CATALOG.platform_plans,
      paid_plans:
        json.paid_plans.length > 0
          ? json.paid_plans
          : FALLBACK_CATALOG.paid_plans,
      nodes: json.nodes.length > 0 ? json.nodes : FALLBACK_CATALOG.nodes,
      templates:
        json.templates.length > 0
          ? json.templates
          : FALLBACK_CATALOG.templates,
      meta: json.meta,
    };

    return NextResponse.json(
      { source: "live" as const, ...merged },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { source: "fallback" as const, ...FALLBACK_CATALOG },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } finally {
    clearTimeout(timer);
  }
}
