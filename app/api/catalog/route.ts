import { NextResponse } from "next/server";
import {
  FALLBACK_CATALOG,
  sanitizeCatalogPayload,
  VERTEX_LINKS,
  type VertexCatalogResponse,
} from "@/lib/vertex-data";

export const dynamic = "force-dynamic";

const UPSTREAM_TIMEOUT_MS = 4000;
const DISCORD_TIMEOUT_MS = 2000;
const SERVER_CACHE_TTL_MS = 15_000;
const DISCORD_CACHE_TTL_MS = 60_000;
const LIVE_CACHE_HEADER = "public, s-maxage=15, stale-while-revalidate=30";
const DISCORD_INVITE_URL =
  "https://discord.com/api/v10/invites/freevps?with_counts=true";

interface UpstreamCatalogEnvelope {
  source: "live" | "fallback";
  data: VertexCatalogResponse;
}

interface DiscordCounts {
  discord_members: number | null;
  discord_online: number | null;
}

let inflightUpstream: Promise<UpstreamCatalogEnvelope> | null = null;
let cachedLiveEnvelope: {
  envelope: UpstreamCatalogEnvelope;
  expiresAt: number;
} | null = null;

let inflightDiscord: Promise<DiscordCounts> | null = null;
let cachedDiscordCounts: {
  counts: DiscordCounts;
  expiresAt: number;
} | null = null;

function toValidCount(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return Math.floor(value);
  }
  return null;
}

async function fetchDiscordCountsOnce(): Promise<DiscordCounts> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DISCORD_TIMEOUT_MS);

  try {
    const response = await fetch(DISCORD_INVITE_URL, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      return { discord_members: null, discord_online: null };
    }

    const json: unknown = await response.json();
    if (typeof json !== "object" || json === null || Array.isArray(json)) {
      return { discord_members: null, discord_online: null };
    }

    const record = json as Record<string, unknown>;
    return {
      discord_members: toValidCount(record.approximate_member_count),
      discord_online: toValidCount(record.approximate_presence_count),
    };
  } catch {
    return { discord_members: null, discord_online: null };
  } finally {
    clearTimeout(timer);
  }
}

async function getDiscordCounts(): Promise<DiscordCounts> {
  if (cachedDiscordCounts && Date.now() < cachedDiscordCounts.expiresAt) {
    return cachedDiscordCounts.counts;
  }

  if (!inflightDiscord) {
    inflightDiscord = fetchDiscordCountsOnce()
      .then((counts) => {
        if (counts.discord_members !== null || counts.discord_online !== null) {
          cachedDiscordCounts = {
            counts,
            expiresAt: Date.now() + DISCORD_CACHE_TTL_MS,
          };
        }
        return counts;
      })
      .finally(() => {
        inflightDiscord = null;
      });
  }

  return inflightDiscord;
}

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

async function getCatalogEnvelope(): Promise<UpstreamCatalogEnvelope> {
  if (cachedLiveEnvelope && Date.now() < cachedLiveEnvelope.expiresAt) {
    return cachedLiveEnvelope.envelope;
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

  return inflightUpstream;
}

export async function GET() {
  const [envelope, discord] = await Promise.all([
    getCatalogEnvelope(),
    getDiscordCounts(),
  ]);

  const data: VertexCatalogResponse = {
    ...envelope.data,
    meta: {
      ...envelope.data.meta,
      discord_members:
        discord.discord_members ?? envelope.data.meta.discord_members ?? null,
      discord_online:
        discord.discord_online ?? envelope.data.meta.discord_online ?? null,
    },
  };

  return NextResponse.json(
    { source: envelope.source, ...data },
    {
      status: 200,
      headers: {
        "Cache-Control":
          envelope.source === "live" ? LIVE_CACHE_HEADER : "no-store",
      },
    },
  );
}
