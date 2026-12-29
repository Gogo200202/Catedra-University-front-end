import axios from "axios";
import type { AxiosRequestConfig } from "axios";

/** Single shared HTTP client for every API module. */
export const api = axios.create({ baseURL: "/api" });

/** Builds the bearer-token config used by authenticated endpoints. */
export function authConfig(token: string): AxiosRequestConfig {
  return { headers: { Authorization: `Bearer ${token}` } };
}

const DEFAULT_CACHE_TTL_MS = 60_000;

interface CacheEntry {
  expiresAt: number;
  data: unknown;
}

const responseCache = new Map<string, CacheEntry>();
const inFlightRequests = new Map<string, Promise<unknown>>();

function cacheKey(url: string, config?: AxiosRequestConfig): string {
  return `${url}?${JSON.stringify(config ?? {})}`;
}

/**
 * GET with a small in-memory cache and in-flight deduplication.
 *
 * Public catalogue endpoints are read repeatedly while navigating between
 * pages, so caching them avoids duplicate requests and keeps back-navigation
 * instantaneous. Mutations call {@link clearApiCache} to drop stale entries.
 */
export async function cachedGet<T>(
  url: string,
  config?: AxiosRequestConfig,
  ttlMs = DEFAULT_CACHE_TTL_MS,
): Promise<T> {
  const key = cacheKey(url, config);
  const cached = responseCache.get(key);

  if (cached && cached.expiresAt > Date.now()) {
    return cached.data as T;
  }

  const existing = inFlightRequests.get(key);
  if (existing) {
    return existing as Promise<T>;
  }

  const request = api
    .get<T>(url, config)
    .then((response) => {
      responseCache.set(key, {
        expiresAt: Date.now() + ttlMs,
        data: response.data,
      });
      return response.data;
    })
    .finally(() => {
      inFlightRequests.delete(key);
    });

  inFlightRequests.set(key, request);
  return request;
}

/** Drops every cached GET response. Called after any mutation. */
export function clearApiCache(): void {
  responseCache.clear();
}
