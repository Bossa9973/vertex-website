"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  FALLBACK_CATALOG,
  VERTEX_LINKS,
  type VertexCatalogResponse,
} from "./vertex-data";

export type CatalogSource = "live" | "fallback";

export interface CatalogResult {
  data: VertexCatalogResponse;
  source: CatalogSource;
  error: string | null;
}

const DEFAULT_TIMEOUT_MS = 5000;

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

/**
 * Fetches live plans, nodes, templates, and platform status from GET /api/public/catalog
 * with a strict timeout and safe fallback to static canonical data.
 */
export async function fetchVertexCatalog(options?: {
  timeoutMs?: number;
  signal?: AbortSignal;
}): Promise<CatalogResult> {
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  options?.signal?.addEventListener("abort", onExternalAbort, { once: true });

  try {
    const response = await fetch(VERTEX_LINKS.catalogApi, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Catalog API returned HTTP ${response.status}`);
    }

    const json: unknown = await response.json();
    if (!isValidCatalogPayload(json)) {
      throw new Error("Catalog API returned unexpected schema");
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

    return { data: merged, source: "live", error: null };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.name === "AbortError"
          ? "Catalog request timed out"
          : err.message
        : "Unable to reach Vertex catalog API";

    return {
      data: FALLBACK_CATALOG,
      source: "fallback",
      error: message,
    };
  } finally {
    clearTimeout(timer);
    options?.signal?.removeEventListener("abort", onExternalAbort);
  }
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
 * React hook for client components (/plans, /status, homepage stock pills) that
 * immediately renders fallback data (zero layout shift) and hydrates with live API data.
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
  const abortRef = useRef<AbortController | null>(null);

  const loadCatalog = useCallback(
    async (markLoading: boolean) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      if (markLoading) setLoading(true);

      const result = await fetchVertexCatalog({
        timeoutMs,
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      setData(result.data);
      setSource(result.source);
      setError(result.error);
      setLastUpdatedAt(result.data.meta.generated_at || new Date().toISOString());
      setLoading(false);
    },
    [timeoutMs],
  );

  const refresh = useCallback(() => loadCatalog(true), [loadCatalog]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    abortRef.current = controller;

    const run = async () => {
      const result = await fetchVertexCatalog({
        timeoutMs,
        signal: controller.signal,
      });
      if (!active || controller.signal.aborted) return;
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
        controller.abort();
      };
    }

    const id = window.setInterval(() => {
      void loadCatalog(false);
    }, pollIntervalMs);

    return () => {
      active = false;
      window.clearInterval(id);
      controller.abort();
    };
  }, [timeoutMs, pollIntervalMs, loadCatalog]);

  return { data, source, loading, error, lastUpdatedAt, refresh };
}
