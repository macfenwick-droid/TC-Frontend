import { cacheLife } from "next/cache";
import { apiProxyTarget } from "@/config/backend";
import type { SellEvent } from "@/lib/api";

export type CategoryEvent = SellEvent & {
  time_tbd?: boolean;
  state?: string | null;
  home_team?: string | null;
  away_team?: string | null;
};

export type CategoryEvents = { phase: string; events: CategoryEvent[] };

/**
 * Upcoming events for a category page (backend: GET /api/events/by-category/{key}, price-free).
 * Cached on the server so the list is in the page HTML for crawlers and visitors don't each call
 * the backend. Returns null when the backend is unreachable; that result is cached only briefly.
 */
export async function getCategoryEvents(apiKey: string): Promise<CategoryEvents | null> {
  "use cache";
  try {
    const res = await fetch(`${apiProxyTarget()}/api/events/by-category/${apiKey}`);
    if (!res.ok) throw new Error(`by-category ${apiKey}: ${res.status}`);
    const data = await res.json();
    cacheLife("hours");
    return { phase: String(data.phase ?? "regular"), events: Array.isArray(data.events) ? data.events : [] };
  } catch {
    cacheLife("minutes");
    return null;
  }
}
