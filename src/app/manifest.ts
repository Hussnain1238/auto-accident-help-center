import type { MetadataRoute } from "next";
import { site } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "AAHC",
    description:
      "Same-day medical evaluations for car accidents, work injuries, and Michigan No-Fault (PIP) cases in Southfield and Metro Detroit.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#D1D03D",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
