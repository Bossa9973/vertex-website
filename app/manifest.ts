import type { MetadataRoute } from "next";
import { VERTEX_LINKS } from "@/lib/vertex-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: VERTEX_LINKS.brandName,
    short_name: VERTEX_LINKS.shortName,
    description: VERTEX_LINKS.description,
    start_url: "/",
    display: "standalone",
    background_color: "#050506",
    theme_color: "#0070f3",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
