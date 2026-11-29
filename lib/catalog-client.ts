"use client";

import { useCallback, useEffect, useState } from "react";
import {
  FALLBACK_CATALOG,
  type VertexCatalogResponse,
} from "./vertex-data";

export type CatalogSource = "live" | "fallback";

export interface CatalogResult {
  data: VertexCatalogResponse;
  source: CatalogSource;
  error: string | null;
}

const DEFAULT_TIMEOUT_MS = 5000;
const CACHE_TTL_MS = 15_000;
const CATALOG_PROXY_PATH = "/api/catalog";

let inflightRequest: Promise<CatalogResult> | null = null;
let cachedEntry: { result: CatalogResult; expiresAt: number } | null = null;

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

async function requestCatalogOnce(timeoutMs: number): Promise<CatalogResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(CATALOG_PROXY_PATH, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Catalog proxy returned HTTP ${response.status}`);
    }

    const json: unknown = await response.json();
    if (!isValidCatalogPayload(json)) {
      throw new Error("Catalog proxy returned unexpected schema");
    }

    const rawSource = isRecord(json) ? json.source : undefined;
    const source: CatalogSource = rawSource === "live" ? "live" : "fallback";

    const data: VertexCatalogResponse = {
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

    return { data, source, error: null };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.name === "AbortError"
          ? "Catalog request timed out"
          : err.message
        : "Unable to reach Vertex catalog endpoint";

    return {
      data: FALLBACK_CATALOG,
      source: "fallback",
      error: message,
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fetches plans, nodes, templates, and platform status from the resilient server proxy
 * GET /api/catalog (which always returns HTTP 200) and deduplicates concurrent callers
 * via a module-level in-flight promise and short TTL cache.
 */
export async function fetchVertexCatalog(options?: {
  timeoutMs?: number;
  signal?: AbortSignal;
  force?: boolean;
}): Promise<CatalogResult> {
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const force = options?.force ?? false;

  if (!force && cachedEntry && Date.now() < cachedEntry.expiresAt) {
    return cachedEntry.result;
  }

  if (!inflightRequest) {
    inflightRequest = requestCatalogOnce(timeoutMs)
      .then((result) => {
        cachedEntry = {
          result,
          expiresAt: Date.now() + CACHE_TTL_MS,
        };
        return result;
      })
      .finally(() => {
        inflightRequest = null;
      });
  }

  return inflightRequest;
}

export interface UseVertexCatalogState {
  data: VertexCatalogResponse;
  source: CatalogSource;
  loading: boolean;
  error: string | null;
  lastUpdatedAt: string | null;
  refresh: () => Promise<void>;
}

/**
 * React hook for client components (/plans, /status, homepage capacity & deploy console)
 * that immediately renders fallback data (zero layout shift) and shares a single deduplicated
 * /api/catalog fetch across all mounted consumers.
 */
export function useVertexCatalog(options?: {
  timeoutMs?: number;
  pollIntervalMs?: number;
}): UseVertexCatalogState {
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const pollIntervalMs = options?.pollIntervalMs ?? 0;

  const [data, setData] = useState<VertexCatalogResponse>(FALLBACK_CATALOG);
  const [source, setSource] = useState<CatalogSource>("fallback");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<string | null>(null);

  const loadCatalog = useCallback(
    async (markLoading: boolean, force: boolean) => {
      if (markLoading) setLoading(true);

      const result = await fetchVertexCatalog({ timeoutMs, force });

      setData(result.data);
      setSource(result.source);
      setError(result.error);
      setLastUpdatedAt(result.data.meta.generated_at || new Date().toISOString());
      setLoading(false);
    },
    [timeoutMs],
  );

  const refresh = useCallback(() => loadCatalog(true, true), [loadCatalog]);

  useEffect(() => {
    let active = true;

    const run = async () => {
      const result = await fetchVertexCatalog({ timeoutMs, force: false });
      if (!active) return;
      setData(result.data);
      setSource(result.source);
      setError(result.error);
      setLastUpdatedAt(result.data.meta.generated_at || new Date().toISOString());
      setLoading(false);
    };

    void run();

    if (!pollIntervalMs || pollIntervalMs <= 0) {
      return () => {
        active = false;
      };
    }

    const id = window.setInterval(() => {
      void fetchVertexCatalog({ timeoutMs, force: true }).then((result) => {
        if (!active) return;
        setData(result.data);
        setSource(result.source);
        setError(result.error);
        setLastUpdatedAt(
          result.data.meta.generated_at || new Date().toISOString(),
        );
        setLoading(false);
      });
    }, pollIntervalMs);

    return () => {
      active = false;
      window.clearInterval(id);
    };
  }, [timeoutMs, pollIntervalMs]);

  return { data, source, loading, error, lastUpdatedAt, refresh };
}
