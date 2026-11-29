import type { MetadataRoute } from "next";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${VERTEX_LINKS.site}/sitemap.xml`,
    host: VERTEX_LINKS.site,
  };
}
