import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { CORE_TOKENS } from "@/lib/tokens";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: SITE.summary,
    start_url: "/",
    display: "standalone",
    background_color: CORE_TOKENS.canvas,
    theme_color: CORE_TOKENS.brand,
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
