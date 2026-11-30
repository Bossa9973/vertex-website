"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  FALLBACK_CATALOG,
  sanitizeCatalogPayload,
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

let requestGeneration = 0;
let inflightRequest: {
  generation: number;
  promise: Promise<CatalogResult>;
} | null = null;
let cachedEntry: {
  result: CatalogResult;
  expiresAt: number;
  generation: number;
} | null = null;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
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
    const sanitized = sanitizeCatalogPayload(json);
    if (!sanitized) {
      throw new Error("Catalog proxy returned unexpected schema");
    }

    const rawSource = isRecord(json) ? json.source : undefined;
    const source: CatalogSource =
      rawSource === "live" && sanitized.isCompleteLive ? "live" : "fallback";

    return { data: sanitized.data, source, error: null };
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

function awaitWithSignal(
  promise: Promise<CatalogResult>,
  signal?: AbortSignal,
): Promise<CatalogResult> {
  if (!signal) return promise;
  if (signal.aborted) {
    return Promise.resolve({
      data: FALLBACK_CATALOG,
      source: "fallback",
      error: "Catalog request aborted",
    });
  }

  return new Promise<CatalogResult>((resolve) => {
    const onAbort = () => {
      cleanup();
      resolve({
        data: FALLBACK_CATALOG,
        source: "fallback",
        error: "Catalog request aborted",
      });
    };

    const cleanup = () => {
      signal.removeEventListener("abort", onAbort);
    };

    signal.addEventListener("abort", onAbort, { once: true });

    promise.then(
      (result) => {
        cleanup();
        resolve(result);
      },
      (err) => {
        cleanup();
        resolve({
          data: FALLBACK_CATALOG,
          source: "fallback",
          error:
            err instanceof Error
              ? err.message
              : "Unable to reach Vertex catalog endpoint",
        });
      },
    );
  });
}

/**
 * Fetches plans, nodes, templates, and platform status from the resilient server proxy
 * GET /api/catalog (which always returns HTTP 200) and deduplicates concurrent callers
 * via a module-level in-flight promise and short TTL cache for live responses only.
 */
export async function fetchVertexCatalog(options?: {
  timeoutMs?: number;
  signal?: AbortSignal;
  force?: boolean;
}): Promise<CatalogResult> {
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const force = options?.force ?? false;
  const signal = options?.signal;

  if (signal?.aborted) {
    return {
      data: FALLBACK_CATALOG,
      source: "fallback",
      error: "Catalog request aborted",
    };
  }

  if (
    !force &&
    cachedEntry &&
    cachedEntry.result.source === "live" &&
    Date.now() < cachedEntry.expiresAt
  ) {
    return cachedEntry.result;
  }

  if (force || !inflightRequest) {
    const myGeneration = ++requestGeneration;
    if (force) {
      cachedEntry = null;
    }

    const promise = requestCatalogOnce(timeoutMs)
      .then((result) => {
        if (myGeneration === requestGeneration) {
          if (result.source === "live") {
            cachedEntry = {
              result,
              expiresAt: Date.now() + CACHE_TTL_MS,
              generation: myGeneration,
            };
          } else {
            cachedEntry = null;
          }
        }
        return result;
      })
      .finally(() => {
        if (inflightRequest?.generation === myGeneration) {
          inflightRequest = null;
        }
      });

    inflightRequest = { generation: myGeneration, promise };
  }

  return awaitWithSignal(inflightRequest.promise, signal);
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

  const mountedRef = useRef(true);
  const activeRequestIdRef = useRef(0);
  const activeControllerRef = useRef<AbortController | null>(null);

  const runFetch = useCallback(
    async (markLoading: boolean, force: boolean) => {
      const requestId = ++activeRequestIdRef.current;
      activeControllerRef.current?.abort();
      const controller = new AbortController();
      activeControllerRef.current = controller;

      if (markLoading && mountedRef.current) {
        setLoading(true);
      }

      const result = await fetchVertexCatalog({
        timeoutMs,
        force,
        signal: controller.signal,
      });

      if (
        !mountedRef.current ||
        controller.signal.aborted ||
        requestId !== activeRequestIdRef.current
      ) {
        return;
      }

      setData(result.data);
      setSource(result.source);
      setError(result.error);
      setLastUpdatedAt(result.data.meta.generated_at || new Date().toISOString());
      setLoading(false);
    },
    [timeoutMs],
  );

  const refresh = useCallback(() => runFetch(true, true), [runFetch]);

  useEffect(() => {
    mountedRef.current = true;
    void runFetch(false, false);

    if (!pollIntervalMs || pollIntervalMs <= 0) {
      return () => {
        mountedRef.current = false;
        activeControllerRef.current?.abort();
      };
    }

    const id = window.setInterval(() => {
      void runFetch(false, true);
    }, pollIntervalMs);

    return () => {
      mountedRef.current = false;
      window.clearInterval(id);
      activeControllerRef.current?.abort();
    };
  }, [pollIntervalMs, runFetch]);

  return { data, source, loading, error, lastUpdatedAt, refresh };
}
