import type { MetadataRoute } from "next";
import { navLinks, serviceLinks, site } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes = [
    { path: "/", priority: 1.0 },
    ...navLinks
      .filter((l) => l.href !== "/")
      .map((l) => ({ path: l.href, priority: 0.8 })),
    { path: "/services", priority: 0.8 },
    ...serviceLinks.map((s) => ({ path: s.href, priority: 0.7 })),
  ];

  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
