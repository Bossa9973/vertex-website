import { NextResponse } from "next/server";
import {
  FALLBACK_CATALOG,
  sanitizeCatalogPayload,
  VERTEX_LINKS,
  type VertexCatalogResponse,
} from "@/lib/vertex-data";

export const dynamic = "force-dynamic";

const UPSTREAM_TIMEOUT_MS = 4000;
const SERVER_CACHE_TTL_MS = 15_000;
const LIVE_CACHE_HEADER = "public, s-maxage=15, stale-while-revalidate=30";

interface UpstreamCatalogEnvelope {
  source: "live" | "fallback";
  data: VertexCatalogResponse;
}

let inflightUpstream: Promise<UpstreamCatalogEnvelope> | null = null;
let cachedLiveEnvelope: {
  envelope: UpstreamCatalogEnvelope;
  expiresAt: number;
} | null = null;

async function fetchUpstreamCatalog(): Promise<UpstreamCatalogEnvelope> {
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
      return { source: "fallback", data: FALLBACK_CATALOG };
    }

    const json: unknown = await response.json();
    const sanitized = sanitizeCatalogPayload(json);
    if (!sanitized) {
      return { source: "fallback", data: FALLBACK_CATALOG };
    }

    return {
      source: sanitized.isCompleteLive ? "live" : "fallback",
      data: sanitized.data,
    };
  } catch {
    return { source: "fallback", data: FALLBACK_CATALOG };
  } finally {
    clearTimeout(timer);
  }
}

export async function GET() {
  if (cachedLiveEnvelope && Date.now() < cachedLiveEnvelope.expiresAt) {
    return NextResponse.json(
      {
        source: cachedLiveEnvelope.envelope.source,
        ...cachedLiveEnvelope.envelope.data,
      },
      { status: 200, headers: { "Cache-Control": LIVE_CACHE_HEADER } },
    );
  }

  if (!inflightUpstream) {
    inflightUpstream = fetchUpstreamCatalog()
      .then((envelope) => {
        if (envelope.source === "live") {
          cachedLiveEnvelope = {
            envelope,
            expiresAt: Date.now() + SERVER_CACHE_TTL_MS,
          };
        }
        return envelope;
      })
      .finally(() => {
        inflightUpstream = null;
      });
  }

  const envelope = await inflightUpstream;

  return NextResponse.json(
    { source: envelope.source, ...envelope.data },
    {
      status: 200,
      headers: {
        "Cache-Control":
          envelope.source === "live" ? LIVE_CACHE_HEADER : "no-store",
      },
    },
  );
}
