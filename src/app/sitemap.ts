import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { categories } from "@/content/categories";
import { teams } from "@/content/teams";

type Route = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  /**
   * Date the page's content last really changed (YYYY-MM-DD). Bump it when you edit the page.
   * Google ignores lastmod if it's always "now", so don't use new Date() here.
   * Omitted for /news: it's a live feed, `changeFrequency: "daily"` covers it.
   */
  lastModified?: string;
};

// Public, indexable pages only. Account, offer and auth pages are disallowed in robots.ts.
const routes: Route[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", lastModified: "2026-12-10" },
  { path: "/sell", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-10" },
  // Category pages: the event list changes daily, so no fixed lastModified.
  ...categories.map((c): Route => ({ path: `/sell/${c.slug}`, priority: 0.8, changeFrequency: "daily" })),
  ...teams.map((t): Route => ({ path: `/sell/${t.slug}`, priority: 0.7, changeFrequency: "daily" })),
  { path: "/sell-season-tickets", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-10" },
  { path: "/how-it-works", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-10" },
  { path: "/trust-and-safety", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-10" },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-10" },
  { path: "/about", priority: 0.6, changeFrequency: "yearly", lastModified: "2026-12-10" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly", lastModified: "2026-12-10" },
  { path: "/news", priority: 0.5, changeFrequency: "daily" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, changeFrequency, lastModified }) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    ...(lastModified && { lastModified }),
    changeFrequency,
    priority,
  }));
}
