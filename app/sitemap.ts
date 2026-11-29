import type { MetadataRoute } from "next";
import { SITE_ROUTES, VERTEX_LINKS } from "@/lib/vertex-data";

const PRIORITIES: Record<(typeof SITE_ROUTES)[number], number> = {
  "/": 1.0,
  "/plans": 0.95,
  "/apps": 0.9,
  "/resellers": 0.85,
  "/status": 0.8,
  "/guides": 0.85,
  "/faq": 0.75,
  "/terms": 0.3,
  "/privacy": 0.3,
};

const FREQUENCIES: Record<
  (typeof SITE_ROUTES)[number],
  MetadataRoute.Sitemap[number]["changeFrequency"]
> = {
  "/": "weekly",
  "/plans": "daily",
  "/apps": "weekly",
  "/resellers": "weekly",
  "/status": "hourly",
  "/guides": "weekly",
  "/faq": "weekly",
  "/terms": "monthly",
  "/privacy": "monthly",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return SITE_ROUTES.map((route) => ({
    url: `${VERTEX_LINKS.site}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: FREQUENCIES[route],
    priority: PRIORITIES[route],
  }));
}
